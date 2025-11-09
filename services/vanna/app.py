from fastapi import FastAPI, HTTPException, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from fastapi.exceptions import RequestValidationError
from pydantic import BaseModel
import os
from dotenv import load_dotenv
import vanna as vn
from groq import Groq
import psycopg2
from psycopg2.extras import RealDictCursor
import json
import traceback
import vanna as vn
from vanna.remote import VannaDefault


load_dotenv()

app = FastAPI(title="Vanna AI Service")

# Global exception handler for unhandled exceptions
@app.exception_handler(Exception)
async def global_exception_handler(request: Request, exc: Exception):
    import traceback
    error_trace = traceback.format_exc()
    
    # Get error message
    error_msg = ""
    try:
        if hasattr(exc, 'message') and exc.message:
            error_msg = str(exc.message)
        elif hasattr(exc, 'args') and exc.args and len(exc.args) > 0:
            error_msg = str(exc.args[0])
        else:
            error_msg = str(exc) if str(exc) else repr(exc)
    except:
        error_msg = repr(exc)
    
    if not error_msg or error_msg.strip() == "":
        error_msg = f"{type(exc).__name__}: An unexpected error occurred"
    
    print(f"GLOBAL ERROR HANDLER: {error_msg}")
    print(f"GLOBAL ERROR TRACEBACK:\n{error_trace}")
    
    # Ensure we always return a valid JSON response
    return JSONResponse(
        status_code=500,
        content={"detail": f"Internal server error: {error_msg}"},
        headers={"Content-Type": "application/json"}
    )

# CORS configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, specify your frontend domain
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Parse DATABASE_URL
DATABASE_URL = os.getenv("DATABASE_URL", "")
if DATABASE_URL.startswith("postgresql+psycopg://"):
    DATABASE_URL = DATABASE_URL.replace("postgresql+psycopg://", "postgresql://")

# Initialize Groq client
GROQ_API_KEY = os.getenv("GROQ_API_KEY", "")
if not GROQ_API_KEY:
    print("Warning: GROQ_API_KEY not set. Vanna AI will not work properly.")

# Initialize Vanna with Groq
# ✅ Initialize Vanna (optional - only if using Vanna cloud models)
try:
    vanna_model_name = os.getenv("VANNA_MODEL_NAME", "")
    vanna_api_key = os.getenv("VANNA_API_KEY", "")

    if vanna_api_key and vanna_model_name:
        vn_client = VannaDefault(model=vanna_model_name, api_key=vanna_api_key)
        print("✅ Vanna initialized using VannaDefault")
    else:
        print("ℹ️ Vanna cloud not used — Groq mode active")
except Exception as e:
    print("⚠️ Error initializing Vanna Default:", e)


# Database connection helper
def get_db_connection():
    """Get database connection from DATABASE_URL or individual env vars"""
    if DATABASE_URL:
        return psycopg2.connect(DATABASE_URL)
    else:
        return psycopg2.connect(
            host=os.getenv("DB_HOST", "localhost"),
            dbname=os.getenv("DB_NAME", "analytics"),
            user=os.getenv("DB_USER", "postgres"),
            password=os.getenv("DB_PASSWORD", "postgres"),
            port=os.getenv("DB_PORT", "5432"),
        )

# Request/Response models
class ChatRequest(BaseModel):
    query: str

class ChatResponse(BaseModel):
    sql: str
    results: list
    chart_type: str = None

def execute_sql(sql: str):
    """Execute SQL query and return results"""
    try:
        print(f"DEBUG: Executing SQL: {sql}")
        conn = get_db_connection()
        cursor = conn.cursor(cursor_factory=RealDictCursor)
        cursor.execute(sql)
        results = cursor.fetchall()
        cursor.close()
        conn.close()
        
        # Convert to list of dicts
        return [dict(row) for row in results]
    except Exception as e:
        error_msg = str(e) if str(e) else repr(e) if e else "Unknown database error"
        error_type = type(e).__name__
        full_error = f"{error_type}: {error_msg}"
        
        print(f"DEBUG: SQL execution error: {full_error}")
        print(f"DEBUG: SQL that failed: {sql}")
        
        if "connection" in error_msg.lower() or "could not connect" in error_msg.lower():
            raise HTTPException(status_code=503, detail=f"Database connection error: {full_error}. Please ensure PostgreSQL is running.")
        elif "does not exist" in error_msg.lower() or ("relation" in error_msg.lower() and "does not exist" in error_msg.lower()):
            raise HTTPException(status_code=400, detail=f"SQL error: {full_error}. The generated SQL references a table or column that doesn't exist. Please rephrase your question.")
        elif "syntax error" in error_msg.lower() or "invalid" in error_msg.lower():
            raise HTTPException(status_code=400, detail=f"SQL syntax error: {full_error}")
        else:
            raise HTTPException(status_code=500, detail=f"Database error: {full_error}")

def generate_sql_with_groq(query: str) -> str:
    """Generate SQL using Groq LLM"""
    if not GROQ_API_KEY:
        raise HTTPException(status_code=500, detail="GROQ_API_KEY not configured. Please add your Groq API key to services/vanna/.env file. Get one free at https://console.groq.com/")
    
    try:
        client = Groq(api_key=GROQ_API_KEY)
        
        # Get database schema information
        schema_prompt = """
You are a SQL expert. Given the following database schema, generate a PostgreSQL query.

IMPORTANT: Use ONLY these exact table names and columns. Do not invent tables like "transactions" or "spending".

Database Schema:
- vendors (vendor_id, name, contact_email, contact_phone)
- customers (customer_id, name, contact_email)
- invoices (invoice_id, invoice_number, vendor_id, customer_id, invoice_date, due_date, status, total_amount, currency)
- line_items (line_item_id, invoice_id, description, category, quantity, unit_price, amount)
- payments (payment_id, invoice_id, payment_date, amount, payment_method, status)

Invoice status can be: pending, paid, overdue, cancelled
Payment status can be: pending, completed, failed, refunded
Payment method can be: credit_card, wire_transfer, check, ach, other

For "total spend" or "spending" questions, use: SELECT SUM(total_amount) FROM invoices
For vendor-related questions, JOIN invoices with vendors using vendor_id
For category spending, use line_items joined with invoices

Generate a PostgreSQL query for the following question: {query}

Return ONLY the SQL query, no explanations, no markdown code blocks.
"""
        
        response = client.chat.completions.create(
            model="llama-3.3-70b-versatile",  # Updated to current model
            messages=[
                {"role": "system", "content": schema_prompt.format(query=query)},
                {"role": "user", "content": query}
            ],
            temperature=0.1,
            max_tokens=500
        )
        
        sql = response.choices[0].message.content.strip()
        
        # Clean up SQL (remove markdown code blocks if present)
        if sql.startswith("```"):
            sql = sql.split("```")[1]
            if sql.startswith("sql"):
                sql = sql[3:]
            sql = sql.strip()
        
        if not sql:
            raise HTTPException(status_code=500, detail="Generated SQL query is empty")
        
        return sql
    except HTTPException:
        raise
    except Exception as e:
        error_msg = str(e) if e else repr(e) if e else "Unknown error"
        error_type = type(e).__name__
        full_error = f"{error_type}: {error_msg}" if error_msg else error_type
        
        if "api_key" in error_msg.lower() or "authentication" in error_msg.lower():
            raise HTTPException(status_code=401, detail=f"Groq API authentication failed: {full_error}. Please check your GROQ_API_KEY.")
        elif "model" in error_msg.lower() and ("decommissioned" in error_msg.lower() or "not found" in error_msg.lower()):
            raise HTTPException(status_code=400, detail=f"Model error: {full_error}. The model may have been decommissioned. Please update the model name in the code.")
        elif "rate limit" in error_msg.lower():
            raise HTTPException(status_code=429, detail="Groq API rate limit exceeded. Please try again later.")
        elif "proxies" in error_msg.lower() or "TypeError" in error_type:
            raise HTTPException(status_code=500, detail=f"Groq API error: {full_error}. This might be a library version issue. Try: pip install --upgrade groq httpx httpcore")
        else:
            raise HTTPException(status_code=500, detail=f"Error generating SQL: {full_error}")

def suggest_chart_type(sql: str, results: list) -> str:
    """Suggest chart type based on query and results"""
    sql_lower = sql.lower()
    
    if "count" in sql_lower or "group by" in sql_lower:
        if len(results) <= 10:
            return "bar"
        return "line"
    elif "sum" in sql_lower or "total" in sql_lower:
        if "month" in sql_lower or "date" in sql_lower:
            return "line"
        return "bar"
    return "table"

@app.get("/health")
async def health():
    return {"status": "ok"}

@app.post("/api/chat", response_model=ChatResponse)
async def chat(request: ChatRequest):
    try:
        print(f"INFO: Received query: {request.query}")
        
        # Generate SQL using Groq
        print("INFO: Generating SQL...")
        sql = generate_sql_with_groq(request.query)
        print(f"INFO: Generated SQL: {sql}")
        
        # Execute SQL
        print("INFO: Executing SQL...")
        results = execute_sql(sql)
        print(f"INFO: Got {len(results)} results")
        
        # Suggest chart type
        chart_type = suggest_chart_type(sql, results)
        
        return ChatResponse(
            sql=sql,
            results=results,
            chart_type=chart_type
        )
    except HTTPException as e:
        # Log HTTP exceptions before re-raising
        print(f"ERROR: HTTPException: {e.status_code} - {e.detail}")
        raise
    except Exception as e:
        # Log the full error for debugging
        import traceback
        error_trace = traceback.format_exc()
        
        # Get error message - try multiple methods
        error_msg = ""
        try:
            if hasattr(e, 'message') and e.message:
                error_msg = str(e.message)
            elif hasattr(e, 'args') and e.args and len(e.args) > 0:
                error_msg = str(e.args[0])
            else:
                error_msg = str(e)
        except:
            error_msg = repr(e)
        
        # If still empty, use the exception type
        if not error_msg or error_msg.strip() == "":
            error_msg = f"{type(e).__name__}: An unexpected error occurred. Check server logs."
        
        print(f"ERROR: Error processing query: {error_msg}")
        print(f"ERROR: Exception type: {type(e).__name__}")
        print(f"ERROR: Exception args: {e.args if hasattr(e, 'args') else 'N/A'}")
        print(f"ERROR: Traceback:\n{error_trace}")
        print(f"ERROR: Query was: {request.query}")
        
        # Ensure we always return a non-empty error message
        final_error_msg = f"Error processing query: {error_msg}" if error_msg else "An unknown error occurred while processing your query"
        raise HTTPException(status_code=500, detail=final_error_msg)

if __name__ == "__main__":
    import uvicorn
    port = int(os.getenv("PORT", 8000))
    uvicorn.run(app, host="0.0.0.0", port=port)

