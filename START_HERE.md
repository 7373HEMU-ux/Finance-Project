# 🚀 Quick Start - Your Project is Running!

## ✅ Current Status

- **Frontend**: ✅ Running at http://localhost:3000
- **Backend**: ✅ Running at http://localhost:3001  
- **Database**: ❌ **NOT SET UP** - This is required for the app to work

## 🔴 You Need to Set Up PostgreSQL Database

The application needs a PostgreSQL database to function. Choose **ONE** of these options:

### Option 1: Docker Desktop (Easiest) ⭐

1. **Install Docker Desktop**
   - Download: https://www.docker.com/products/docker-desktop/
   - Install and restart your computer
   - Start Docker Desktop

2. **Run these commands:**
   ```powershell
   docker compose up -d
   npm run db:migrate
   npm run db:seed
   ```

3. **Done!** Your app will work at http://localhost:3000

### Option 2: Cloud Database (No Installation) 🌐

1. **Go to Supabase** (Free): https://supabase.com
2. **Create account** and new project
3. **Copy connection string** from project settings
4. **Update `.env` files:**
   - `apps/api/.env` - Update `DATABASE_URL`
   - `services/vanna/.env` - Update `DATABASE_URL`
5. **Run:**
   ```powershell
   npm run db:migrate
   npm run db:seed
   ```

### Option 3: Install PostgreSQL Locally 💾

1. **Download PostgreSQL**: https://www.postgresql.org/download/windows/
2. **Install** (remember the password you set)
3. **Create database:**
   ```sql
   CREATE DATABASE analytics;
   ```
4. **Update `apps/api/.env`:**
   ```env
   DATABASE_URL=postgresql://postgres:YOUR_PASSWORD@localhost:5432/analytics
   ```
5. **Run:**
   ```powershell
   npm run db:migrate
   npm run db:seed
   ```

## 📍 After Database Setup

Once the database is set up, refresh http://localhost:3000 and you'll see:
- Dashboard with real data
- Charts and metrics
- Invoices table
- Chat with Data (needs Vanna AI setup)

## 🤖 Optional: Chat with Data Feature

To enable the "Chat with Data" feature:

1. **Get Groq API Key** (Free): https://console.groq.com/
2. **Add to `services/vanna/.env`:**
   ```env
   GROQ_API_KEY=your_key_here
   ```
3. **Start Vanna AI:**
   ```powershell
   cd services/vanna
   python -m venv venv
   venv\Scripts\activate
   pip install -r requirements.txt
   python app.py
   ```

## 🆘 Need Help?

- See `QUICK_START.md` for detailed instructions
- See `docs/ENV_SETUP.md` for environment variables
- See `docs/DEPLOYMENT.md` for deployment guide

## 🎯 Right Now

**Your services are running but waiting for database:**
- Visit http://localhost:3000 (you'll see loading/errors until DB is set up)
- Visit http://localhost:3001/health (backend is healthy)

**Next step:** Choose one of the database options above! 🚀



