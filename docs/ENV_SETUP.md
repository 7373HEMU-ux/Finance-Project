# Environment Variables Setup

## Backend API (apps/api/.env)

```env
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/analytics
PORT=3001
NODE_ENV=development
FRONTEND_URL=http://localhost:3000
VANNA_API_BASE_URL=http://localhost:8000
```

## Frontend (apps/web/.env.local)

```env
NEXT_PUBLIC_API_BASE=http://localhost:3001
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

## Vanna AI Service (services/vanna/.env)

### Option 1: Use full DATABASE_URL
```env
DATABASE_URL=postgresql+psycopg://postgres:postgres@localhost:5432/analytics
GROQ_API_KEY=your_groq_api_key_here
VANNA_API_KEY=
PORT=8000
```

### Option 2: Use individual connection parameters
```env
DB_HOST=localhost
DB_NAME=analytics
DB_USER=postgres
DB_PASSWORD=postgres
DB_PORT=5432
GROQ_API_KEY=your_groq_api_key_here
VANNA_API_KEY=
PORT=8000
```

## Getting a Groq API Key

1. Visit https://console.groq.com/
2. Sign up or log in
3. Navigate to API Keys section
4. Create a new API key
5. Copy the key and add it to `services/vanna/.env`

## Production Environment Variables

For production deployment:

### Vercel (Frontend + Backend)
- Set all environment variables in Vercel dashboard
- Ensure `NEXT_PUBLIC_API_BASE` points to your backend URL
- Ensure `VANNA_API_BASE_URL` points to your Vanna AI service URL

### Vanna AI Service (Render/Railway/Fly.io)
- Set `DATABASE_URL` to your production PostgreSQL connection string
- Set `GROQ_API_KEY` to your Groq API key
- Set `PORT` (usually auto-configured by platform)
- Update CORS origins in `app.py` to allow your frontend domain


