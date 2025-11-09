# 🚀 Quick Database Setup - Get Running in 5 Minutes!

## Current Status
- ✅ Frontend: http://localhost:3000 (OPENED IN BROWSER)
- ✅ Backend: http://localhost:3001  
- ❌ Database: **NEEDED NOW**

## ⚡ FASTEST OPTION: Use Supabase (Free, No Installation)

### Step 1: Create Free Database (2 minutes)
1. Go to: **https://supabase.com**
2. Click **"Start your project"** → Sign up (free)
3. Click **"New Project"**
4. Choose organization and fill in:
   - **Name**: `analytics-dashboard`
   - **Database Password**: (choose a strong password - SAVE IT!)
   - **Region**: Choose closest to you
5. Click **"Create new project"**
6. Wait ~2 minutes for setup

### Step 2: Get Connection String (1 minute)
1. In your project, go to **Settings** (gear icon) → **Database**
2. Scroll down to **"Connection string"**
3. Under **"Connection string"**, select **"URI"**
4. Copy the connection string (looks like: `postgresql://postgres.xxxx:password@aws-0-us-east-1.pooler.supabase.com:6543/postgres`)

### Step 3: Update Environment Files (1 minute)

**Update `apps/api/.env`:**
```env
DATABASE_URL=postgresql://postgres.xxxx:YOUR_PASSWORD@aws-0-us-east-1.pooler.supabase.com:6543/postgres
PORT=3001
NODE_ENV=development
FRONTEND_URL=http://localhost:3000
VANNA_API_BASE_URL=http://localhost:8000
```
*(Replace with your actual connection string from Supabase)*

**Update `services/vanna/.env`:**
```env
DATABASE_URL=postgresql+psycopg://postgres.xxxx:YOUR_PASSWORD@aws-0-us-east-1.pooler.supabase.com:6543/postgres
GROQ_API_KEY=
PORT=8000
```
*(Same connection string, but add `+psycopg` after `postgresql`)*

### Step 4: Run Database Setup (1 minute)
```powershell
cd C:\Users\LENOVO\Desktop\project1
npm run db:migrate
npm run db:seed
```

### Step 5: Restart Backend
Stop the backend (Ctrl+C) and restart:
```powershell
cd apps/api
npm run dev
```

### ✅ Done! 
Refresh http://localhost:3000 and you'll see your data!

---

## Alternative: Install Docker Desktop

If you prefer Docker:

1. **Download Docker Desktop**: https://www.docker.com/products/docker-desktop/
2. **Install and restart** your computer
3. **Start Docker Desktop**
4. **Run:**
   ```powershell
   docker compose up -d
   npm run db:migrate
   npm run db:seed
   ```

---

## Need Help?

- The browser should now be open showing the app
- You'll see errors until the database is set up
- Follow the Supabase steps above (takes ~5 minutes)
- Once database is set up, refresh the page!



