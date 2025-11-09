# Vanna AI Service

Python FastAPI service for natural language to SQL queries using Vanna AI and Groq.

## Setup

1. Install dependencies:
```bash
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
```

2. Configure environment variables (copy `.env.example` to `.env`):
```env
DATABASE_URL=postgresql+psycopg://postgres:postgres@localhost:5432/analytics
GROQ_API_KEY=your_groq_api_key_here
VANNA_API_KEY=your_vanna_api_key_here
PORT=8000
```

3. Run the service:
```bash
python app.py
```

Or with uvicorn:
```bash
uvicorn app:app --host 0.0.0.0 --port 8000 --reload
```

## API Endpoints

- `POST /api/chat` - Process natural language query
  - Request: `{ "query": "What's the total spend in the last 90 days?" }`
  - Response: `{ "sql": "...", "results": [...], "chart_type": "bar" }`

- `GET /health` - Health check

