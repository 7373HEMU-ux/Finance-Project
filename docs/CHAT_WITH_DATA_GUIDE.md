# Chat with Data - Query Guide

The "Chat with Data" feature allows you to ask natural language questions about your invoice analytics data. The AI will convert your question into SQL and return the results.

## 📊 What You Can Ask About

### 1. **Spending & Financial Totals**

Ask about overall spending, totals, and averages:

- "What's the total spend this year?"
- "Show me total spending by month"
- "What's the average invoice amount?"
- "How much did we spend in Q1 2024?"
- "What's the total spend in the last 90 days?"
- "Show me spending by category"
- "How much did we spend on Infrastructure?"

### 2. **Vendors**

Query vendor information and spending:

- "List top 5 vendors by total spend"
- "Which vendor has the most invoices?"
- "Show all vendors and their total spending"
- "What vendors did we pay in January 2024?"
- "Which vendor has the highest average invoice amount?"
- "Show vendor contact information"

### 3. **Customers**

Ask about customer data:

- "Show all customers and their total invoice amounts"
- "Which customer has the most invoices?"
- "List customers with pending invoices"
- "Show customer spending breakdown"

### 4. **Invoices**

Query invoice status, dates, and amounts:

- "Show all pending invoices"
- "List overdue invoices"
- "How many invoices were paid in 2024?"
- "Show invoices with amount greater than $10,000"
- "List invoices from TechCorp Solutions"
- "Show invoices due this month"
- "What invoices are overdue as of today?"

### 5. **Payments**

Ask about payment information:

- "Show all payments made by wire transfer"
- "What's the total amount paid this year?"
- "List failed payments"
- "Show payment methods and their counts"
- "How many payments were made in March 2024?"
- "Show completed payments by payment method"
- "What's the average payment amount?"

### 6. **Categories & Line Items**

Query spending by category and line item details:

- "Show spending by category"
- "What categories have the highest spending?"
- "List all line items for invoice INV-2024-001"
- "Show line items with quantity greater than 10"
- "What's the total spending in the Marketing category?"
- "Show line items by category"

### 7. **Time-Based Queries**

Ask questions about specific time periods:

- "Show invoices from January 2024"
- "What was the spending in Q2 2024?"
- "List payments made last month"
- "Show monthly spending trends"
- "What invoices are due in the next 30 days?"

### 8. **Status-Based Queries**

Filter by invoice or payment status:

- "Show all paid invoices"
- "List pending invoices"
- "Show cancelled invoices"
- "What payments are still pending?"
- "Show completed payments"

## 💡 Tips for Best Results

1. **Be Specific**: Instead of "show invoices", try "show pending invoices from January 2024"

2. **Use Natural Language**: You don't need to know SQL - just ask naturally:
   - ✅ "What's the total spend this year?"
   - ❌ "SELECT SUM(total_amount) FROM invoices WHERE..."

3. **Mention Time Periods**: Include dates or time ranges when relevant:
   - "Show spending in 2024"
   - "List invoices from last month"

4. **Specify Filters**: Add conditions to narrow results:
   - "Show invoices over $5,000"
   - "List vendors with more than 3 invoices"

5. **Ask for Aggregations**: Request totals, counts, averages:
   - "What's the total spending?"
   - "How many invoices are pending?"
   - "What's the average invoice amount?"

## 🔍 Example Complex Queries

You can also combine multiple conditions:

- "Show top 5 vendors by total spend in 2024"
- "List all pending invoices over $5,000 from TechCorp Solutions"
- "What's the total spending by category for Q1 2024?"
- "Show invoices paid by wire transfer in the last 3 months"
- "List customers with overdue invoices and their total amounts"

## ⚠️ Important Notes

- The chat feature requires the **Vanna AI service** to be running on port 8000
- You need a **GROQ_API_KEY** configured in `services/vanna/.env`
- The AI generates SQL queries based on your question, so results depend on how well it interprets your intent
- If a query doesn't work as expected, try rephrasing it more clearly

## 🚀 Getting Started

1. Make sure the Vanna AI service is running:
   ```bash
   cd services/vanna
   python app.py
   ```

2. Navigate to the Chat with Data page in your dashboard

3. Start with simple questions like:
   - "What's the total spend?"
   - "Show top 5 vendors"
   - "List all pending invoices"

4. The AI will show you:
   - The generated SQL query
   - The results in a table
   - A chart (if applicable)

Enjoy exploring your data! 🎉

