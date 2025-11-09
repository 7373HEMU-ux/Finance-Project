# Deployment Guide

## Frontend & Backend (Vercel)

### Prerequisites
- GitHub repository with your code
- Vercel account

### Steps

1. **Connect Repository to Vercel**
   - Go to https://vercel.com
   - Click "New Project"
   - Import your GitHub repository

2. **Configure Project Settings**
   - **Root Directory**: Leave as default (or set to project root)
   - **Framework Preset**: Next.js (for frontend)
   - **Build Command**: `cd apps/web && npm run build`
   - **Output Directory**: `apps/web/.next`

3. **Set Environment Variables**
   In Vercel dashboard, add the following:

   **For Frontend:**
   ```
   NEXT_PUBLIC_API_BASE=https://your-backend.vercel.app
   NEXT_PUBLIC_APP_URL=https://your-app.vercel.app
   ```

   **For Backend (if deploying separately):**
   ```
   DATABASE_URL=postgresql://user:pass@host:5432/dbname
   PORT=3001
   NODE_ENV=production
   FRONTEND_URL=https://your-frontend.vercel.app
   VANNA_API_BASE_URL=https://your-vanna-service.onrender.com
   ```

4. **Deploy**
   - Vercel will automatically deploy on push to main branch
   - Or manually trigger deployment from dashboard

### Alternative: Deploy Backend Separately

If you want to deploy the backend separately (e.g., on Railway or Render):

1. Set root directory to `apps/api`
2. Build command: `npm run build`
3. Start command: `npm start`
4. Set environment variables as shown above

## Vanna AI Service

### Option 1: Render

1. **Create New Web Service**
   - Go to https://render.com
   - Click "New" → "Web Service"
   - Connect your GitHub repository

2. **Configure Service**
   - **Name**: `analytics-vanna-ai`
   - **Root Directory**: `services/vanna`
   - **Environment**: Python 3
   - **Build Command**: `pip install -r requirements.txt`
   - **Start Command**: `python app.py`

3. **Set Environment Variables**
   ```
   DATABASE_URL=postgresql+psycopg://user:pass@host:5432/dbname
   GROQ_API_KEY=your_groq_api_key
   PORT=8000
   ```

4. **Deploy**
   - Render will automatically deploy
   - Note the service URL (e.g., `https://analytics-vanna-ai.onrender.com`)

### Option 2: Railway

1. **Create New Project**
   - Go to https://railway.app
   - Click "New Project" → "Deploy from GitHub repo"

2. **Configure Service**
   - Select your repository
   - Railway will auto-detect Python
   - Set root directory to `services/vanna`

3. **Set Environment Variables**
   - Same as Render above

4. **Deploy**
   - Railway will automatically deploy

### Option 3: Fly.io

1. **Install Fly CLI**
   ```bash
   curl -L https://fly.io/install.sh | sh
   ```

2. **Create Fly App**
   ```bash
   cd services/vanna
   fly launch
   ```

3. **Set Environment Variables**
   ```bash
   fly secrets set DATABASE_URL=postgresql+psycopg://...
   fly secrets set GROQ_API_KEY=...
   ```

4. **Deploy**
   ```bash
   fly deploy
   ```

### Option 4: Digital Ocean App Platform

1. **Create New App**
   - Go to https://cloud.digitalocean.com/apps
   - Click "Create App" → "GitHub"

2. **Configure Service**
   - Select repository
   - Set root directory to `services/vanna`
   - Build command: `pip install -r requirements.txt`
   - Run command: `python app.py`

3. **Set Environment Variables**
   - Same as other platforms

4. **Deploy**
   - Digital Ocean will automatically deploy

## Database

### Option 1: Supabase (Recommended for Quick Start)

1. **Create Project**
   - Go to https://supabase.com
   - Create new project

2. **Get Connection String**
   - Go to Project Settings → Database
   - Copy connection string
   - Format: `postgresql://postgres:[PASSWORD]@[HOST]:5432/postgres`

3. **Run Migrations**
   ```bash
   # Update DATABASE_URL in apps/api/.env
   npm run db:migrate
   npm run db:seed
   ```

### Option 2: Neon

1. **Create Project**
   - Go to https://neon.tech
   - Create new project

2. **Get Connection String**
   - Copy from dashboard
   - Use for all services

3. **Run Migrations**
   - Same as Supabase

### Option 3: Railway PostgreSQL

1. **Create Database**
   - In Railway dashboard, add PostgreSQL service

2. **Get Connection String**
   - Available in service variables

3. **Run Migrations**
   - Same as above

## CORS Configuration

After deployment, update CORS settings:

### Backend (apps/api/src/index.ts)
```typescript
app.use(cors({
  origin: process.env.FRONTEND_URL || 'https://your-app.vercel.app',
  credentials: true,
}));
```

### Vanna AI (services/vanna/app.py)
```python
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "https://your-app.vercel.app",
        "http://localhost:3000",  # For local development
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
```

## Post-Deployment Checklist

- [ ] Database migrations run successfully
- [ ] Database seeded with test data
- [ ] Frontend can connect to backend API
- [ ] Backend can connect to Vanna AI service
- [ ] Vanna AI can connect to database
- [ ] CORS configured correctly
- [ ] Environment variables set in all services
- [ ] Health checks passing (`/health` endpoints)
- [ ] Test chat functionality
- [ ] Test dashboard data loading

## Troubleshooting

### Frontend can't connect to backend
- Check `NEXT_PUBLIC_API_BASE` is set correctly
- Verify backend is deployed and accessible
- Check CORS settings

### Backend can't connect to Vanna AI
- Verify `VANNA_API_BASE_URL` is correct
- Check Vanna AI service is running
- Verify CORS allows backend origin

### Vanna AI can't connect to database
- Verify `DATABASE_URL` is correct
- Check database is accessible from Vanna AI service
- Verify network/firewall settings

### SQL generation not working
- Verify `GROQ_API_KEY` is set
- Check Groq API quota/limits
- Review Vanna AI service logs


