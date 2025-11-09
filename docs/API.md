# API Documentation

All API endpoints are prefixed with `/api`.

## Overview Statistics

### `GET /api/stats`

Returns dashboard overview statistics.

**Response:**
```json
{
  "totalSpend": 1250000.00,
  "totalInvoicesProcessed": 150,
  "documentsUploaded": 200,
  "averageInvoiceValue": 8333.33
}
```

## Invoice Trends

### `GET /api/invoice-trends`

Returns monthly invoice trends (count and total spend).

**Response:**
```json
[
  {
    "month": "2024-01",
    "invoiceCount": 25,
    "totalSpend": 125000.00
  },
  {
    "month": "2024-02",
    "invoiceCount": 30,
    "totalSpend": 150000.00
  }
]
```

## Top Vendors

### `GET /api/vendors/top10`

Returns top 10 vendors by total spend.

**Response:**
```json
[
  {
    "vendor_id": "V001",
    "name": "TechCorp Solutions",
    "totalSpend": 250000.00
  },
  {
    "vendor_id": "V002",
    "name": "Design Studio Pro",
    "totalSpend": 180000.00
  }
]
```

## Category Spend

### `GET /api/category-spend`

Returns spending grouped by category.

**Response:**
```json
[
  {
    "category": "Infrastructure",
    "totalSpend": 500000.00
  },
  {
    "category": "Design",
    "totalSpend": 300000.00
  }
]
```

## Cash Outflow Forecast

### `GET /api/cash-outflow`

Returns expected cash outflow by date range.

**Query Parameters:**
- `startDate` (optional): Start date (ISO format)
- `endDate` (optional): End date (ISO format)

**Response:**
```json
[
  {
    "date": "2024-03-15",
    "amount": 50000.00
  },
  {
    "date": "2024-03-20",
    "amount": 75000.00
  }
]
```

## Invoices

### `GET /api/invoices`

Returns paginated list of invoices with filters.

**Query Parameters:**
- `search` (optional): Search by invoice number, vendor, or customer
- `status` (optional): Filter by status (paid, pending, overdue, cancelled)
- `vendor_id` (optional): Filter by vendor ID
- `customer_id` (optional): Filter by customer ID
- `startDate` (optional): Filter by start date
- `endDate` (optional): Filter by end date
- `page` (optional): Page number (default: 1)
- `limit` (optional): Items per page (default: 50)
- `sortBy` (optional): Sort field (default: invoice_date)
- `sortOrder` (optional): Sort order (asc/desc, default: desc)

**Response:**
```json
{
  "invoices": [
    {
      "invoice_id": "INV-2024-001",
      "invoice_number": "INV-2024-001",
      "vendor": "TechCorp Solutions",
      "vendor_id": "V001",
      "customer": "Acme Corporation",
      "customer_id": "C001",
      "invoice_date": "2024-01-15T00:00:00.000Z",
      "due_date": "2024-02-15T00:00:00.000Z",
      "status": "paid",
      "total_amount": 12500.00,
      "currency": "USD"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 50,
    "total": 150,
    "totalPages": 3
  }
}
```

## Chat with Data

### `POST /api/chat-with-data`

Forwards natural language queries to Vanna AI and returns SQL + results.

**Request Body:**
```json
{
  "query": "What's the total spend in the last 90 days?"
}
```

**Response:**
```json
{
  "sql": "SELECT SUM(total_amount) FROM invoices WHERE invoice_date >= CURRENT_DATE - INTERVAL '90 days'",
  "results": [
    {
      "sum": 250000.00
    }
  ],
  "chart_type": "bar"
}
```

**Chart Types:**
- `bar`: Bar chart (horizontal or vertical)
- `line`: Line chart
- `pie`: Pie chart
- `table`: Table only (no chart)


