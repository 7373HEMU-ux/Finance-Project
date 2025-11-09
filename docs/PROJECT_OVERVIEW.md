# Project Overview

## Architecture

This project is a full-stack analytics dashboard with AI-powered natural language querying capabilities. It follows a monorepo structure with three main components:

### 1. Frontend (apps/web)
- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **UI**: shadcn/ui components + TailwindCSS
- **Charts**: Recharts
- **Features**:
  - Dashboard with overview cards and charts
  - Invoices table with search, filter, and sort
  - Chat with Data interface for natural language queries

### 2. Backend API (apps/api)
- **Runtime**: Node.js with TypeScript
- **Framework**: Express.js
- **Database**: PostgreSQL with Prisma ORM
- **Features**:
  - RESTful API endpoints
  - Database queries and aggregations
  - Proxy to Vanna AI service

### 3. Vanna AI Service (services/vanna)
- **Framework**: FastAPI (Python)
- **LLM**: Groq (Llama/Mixtral models)
- **Features**:
  - Natural language to SQL conversion
  - SQL execution on PostgreSQL
  - Chart type suggestion

## Data Flow

### Dashboard Data Flow
```
Frontend → Backend API → PostgreSQL → Backend API → Frontend
```

### Chat with Data Flow
```
User Query → Frontend → Backend API → Vanna AI Service → Groq LLM
                                                              ↓
Frontend ← Backend API ← Vanna AI Service ← PostgreSQL ← SQL Execution
```

## Database Schema

The database is normalized with the following relationships:

- **Vendors** (1) → (Many) **Invoices**
- **Customers** (1) → (Many) **Invoices**
- **Invoices** (1) → (Many) **Line Items**
- **Invoices** (1) → (Many) **Payments**

See [SCHEMA.md](./SCHEMA.md) for detailed schema documentation.

## Key Features

### Dashboard
- **Overview Cards**: Total spend (YTD), invoices processed, documents uploaded, average invoice value
- **Charts**:
  - Invoice Volume + Value Trend (Line Chart)
  - Spend by Vendor - Top 10 (Horizontal Bar Chart)
  - Spend by Category (Pie Chart)
  - Cash Outflow Forecast (Bar Chart)

### Invoices Table
- Searchable by invoice number, vendor, or customer
- Filterable by status
- Sortable by any column
- Paginated results

### Chat with Data
- Natural language query interface
- SQL generation using Groq LLM
- Automatic chart type detection
- Results displayed as both table and chart

## Technology Choices

### Why Next.js?
- Server-side rendering for better performance
- Built-in API routes (though we use Express for backend)
- Excellent TypeScript support
- Great developer experience

### Why Express.js?
- Lightweight and flexible
- Easy to integrate with Prisma
- Simple proxy setup for Vanna AI

### Why Prisma?
- Type-safe database queries
- Excellent migration system
- Great developer experience
- Automatic type generation

### Why Groq?
- Fast inference speeds
- Cost-effective
- Good SQL generation capabilities
- Easy API integration

### Why Recharts?
- Built for React
- Highly customizable
- Good performance
- Active maintenance

## Project Structure

```
.
├── apps/
│   ├── web/                 # Next.js frontend
│   │   ├── src/
│   │   │   ├── app/         # Next.js app router pages
│   │   │   ├── components/  # React components
│   │   │   └── lib/         # Utilities and API client
│   │   └── package.json
│   └── api/                 # Express.js backend
│       ├── src/
│       │   ├── routes/      # API route handlers
│       │   └── index.ts     # Express app setup
│       ├── prisma/
│       │   ├── schema.prisma # Database schema
│       │   └── seed.ts       # Database seeding
│       └── package.json
├── services/
│   └── vanna/               # Vanna AI Python service
│       ├── app.py           # FastAPI application
│       └── requirements.txt
├── data/
│   └── Analytics_Test_Data.json
├── docs/                    # Documentation
├── docker-compose.yml       # PostgreSQL setup
└── package.json             # Root workspace config
```

## Development Workflow

1. **Start PostgreSQL**: `docker-compose up -d`
2. **Set up database**: `npm run db:generate && npm run db:migrate && npm run db:seed`
3. **Start backend**: `cd apps/api && npm run dev`
4. **Start frontend**: `cd apps/web && npm run dev`
5. **Start Vanna AI**: `cd services/vanna && python app.py`

## Deployment Strategy

- **Frontend + Backend**: Deploy to Vercel (recommended) or separate services
- **Vanna AI**: Deploy to Render/Railway/Fly.io/Digital Ocean
- **Database**: Use managed PostgreSQL (Supabase/Neon/Railway)

See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed deployment instructions.

## Future Enhancements

Potential improvements beyond the baseline requirements:

- [ ] Persistent chat history
- [ ] CSV/Excel export functionality
- [ ] Role-based data views
- [ ] Additional insightful charts
- [ ] Unit tests
- [ ] Docker setup for entire stack
- [ ] Real-time updates via WebSockets
- [ ] Advanced filtering and date range selection
- [ ] Invoice detail view
- [ ] Vendor and customer management


