# Analytics Dashboard with AI Chat

A comprehensive analytics dashboard with natural language query capabilities powered by Vanna AI.

## 🏗️ Project Structure

```
.
├── apps/
│   ├── web/          # Next.js frontend
│   └── api/          # Express.js backend
├── services/
│   └── vanna/        # Vanna AI Python service
├── data/
│   └── Analytics_Test_Data.json
└── package.json      # Root workspace config
```

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ and npm
- PostgreSQL 14+
- Python 3.10+
- Docker (optional, for PostgreSQL)

### 1. Install Dependencies

```bash
npm install
```

### 2. Set Up PostgreSQL Database

**Option A: Using Docker Compose (Recommended)**
```bash
docker-compose up -d
```

**Option B: Using Docker directly**
```bash
docker run --name analytics-db -e POSTGRES_PASSWORD=postgres -e POSTGRES_DB=analytics -p 5432:5432 -d postgres:14
```

**Option C: Use an existing PostgreSQL instance**
Make sure it's accessible and update the `DATABASE_URL` in your environment variables.

### 3. Configure Environment Variables

Create `.env` files in each service directory. See [Environment Setup Guide](./docs/ENV_SETUP.md) for detailed instructions.

**Backend (apps/api/.env):**
```env
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/analytics
PORT=3001
NODE_ENV=development
FRONTEND_URL=http://localhost:3000
VANNA_API_BASE_URL=http://localhost:8000
```

**Frontend (apps/web/.env.local):**
```env
NEXT_PUBLIC_API_BASE=http://localhost:3001
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

**Vanna AI (services/vanna/.env):**
```env
DATABASE_URL=postgresql+psycopg://postgres:postgres@localhost:5432/analytics
GROQ_API_KEY=your_groq_api_key_here
PORT=8000
```

> **Note:** Get your Groq API key from https://console.groq.com/

### 4. Set Up Database Schema

```bash
npm run db:generate
npm run db:migrate
npm run db:seed
```

### 5. Start Development Servers

**Terminal 1 - Backend:**
```bash
cd apps/api
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd apps/web
npm run dev
```

**Terminal 3 - Vanna AI:**
```bash
cd services/vanna
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
python app.py
```

## 📊 Database Schema

See [ER Diagram](#er-diagram) section below.

### Tables:
- `vendors` - Vendor information
- `customers` - Customer information
- `invoices` - Invoice records
- `line_items` - Invoice line items
- `payments` - Payment records
- `categories` - Expense categories

## 🔌 API Endpoints

### Overview
- `GET /api/stats` - Dashboard overview statistics
- `GET /api/invoice-trends` - Monthly invoice trends
- `GET /api/vendors/top10` - Top 10 vendors by spend
- `GET /api/category-spend` - Spending by category
- `GET /api/cash-outflow` - Cash outflow forecast
- `GET /api/invoices` - List invoices with filters
- `POST /api/chat-with-data` - Natural language query endpoint

See [API Documentation](./docs/API.md) for detailed examples.

## 🧠 Chat with Data Workflow

1. User enters natural language query in frontend
2. Frontend sends POST request to `/api/chat-with-data`
3. Backend proxies request to Vanna AI service
4. Vanna AI generates SQL using Groq LLM
5. SQL is executed on PostgreSQL database
6. Results are returned as structured JSON
7. Frontend displays SQL query and results table/chart

## 🚢 Deployment

### Frontend & Backend (Vercel)

1. Connect your GitHub repo to Vercel
2. Configure environment variables in Vercel dashboard
3. Deploy automatically on push

### Vanna AI (Render/Railway/Fly.io)

1. Create new service from GitHub repo
2. Set root directory to `services/vanna`
3. Configure environment variables
4. Deploy

### Database

Use a managed PostgreSQL service (Supabase, Neon, Railway) or self-host.

## 📝 Documentation

- [API Documentation](./docs/API.md) - Complete API reference with examples
- [Database Schema](./docs/SCHEMA.md) - ER diagram and table definitions
- [Environment Setup](./docs/ENV_SETUP.md) - Detailed environment variable configuration

## 🛠️ Tech Stack

- **Frontend**: Next.js 14, TypeScript, shadcn/ui, TailwindCSS, Recharts
- **Backend**: Express.js, TypeScript, Prisma
- **Database**: PostgreSQL
- **AI**: Vanna AI, Groq LLM
- **Monorepo**: Turborepo

## 📄 License

MIT

