# Quick Start Guide - Running the Project

## 🚨 Current Status

✅ **Frontend**: Starting at http://localhost:3000  
✅ **Backend**: Starting at http://localhost:3001  
❌ **Database**: PostgreSQL not running - **REQUIRED**

## ⚡ Quick Setup (Choose One Option)

### Option 1: Docker Desktop (Easiest) ⭐ RECOMMENDED

1. **Install Docker Desktop**
   - Download from: https://www.docker.com/products/docker-desktop/
   - Install and restart your computer
   - Start Docker Desktop

2. **Start PostgreSQL**
   ```powershell
   cd C:\Users\LENOVO\Desktop\project1
   docker compose up -d
   ```

3. **Set up Database**
   ```powershell
   npm run db:migrate
   npm run db:seed
   ```

4. **Restart Backend** (if it's running)
   - Stop the current backend (Ctrl+C)
   - Start again: `cd apps/api && npm run dev`

### Option 2: Local PostgreSQL Installation

1. **Install PostgreSQL**
   - Download from: https://www.postgresql.org/download/windows/
   - Install with default settings
   - Remember the password you set (default user: `postgres`)

2. **Create Database**
   ```sql
   -- Open pgAdmin or psql
   CREATE DATABASE analytics;
   ```

3. **Update .env file** (`apps/api/.env`)
   ```env
   DATABASE_URL=postgresql://postgres:YOUR_PASSWORD@localhost:5432/analytics
   ```

4. **Set up Database**
   ```powershell
   npm run db:migrate
   npm run db:seed
   ```

### Option 3: Cloud Database (Supabase/Neon) - Free Tier

1. **Create Account**
   - Supabase: https://supabase.com (Recommended)
   - Neon: https://neon.tech

2. **Create Project**
   - Create a new project
   - Copy the connection string

3. **Update .env files**
   - Update `DATABASE_URL` in:
     - `apps/api/.env`
     - `services/vanna/.env`
   - Use format: `postgresql://user:password@host:5432/dbname`

4. **Set up Database**
   ```powershell
   npm run db:migrate
   npm run db:seed
   ```

## 🔧 After Database is Set Up

### Start All Services

**Terminal 1 - Frontend (Already running)**
```powershell
cd C:\Users\LENOVO\Desktop\project1\apps\web
npm run dev
```
→ http://localhost:3000

**Terminal 2 - Backend (Already running)**
```powershell
cd C:\Users\LENOVO\Desktop\project1\apps\api
npm run dev
```
→ http://localhost:3001

**Terminal 3 - Vanna AI (Optional - for Chat feature)**
```powershell
cd C:\Users\LENOVO\Desktop\project1\services\vanna

# Create virtual environment (first time only)
python -m venv venv

# Activate virtual environment
venv\Scripts\activate

# Install dependencies (first time only)
pip install -r requirements.txt

# Start service
python app.py
```
→ http://localhost:8000

**Note**: For Vanna AI, you need a Groq API key:
1. Get free API key from: https://console.groq.com/
2. Add to `services/vanna/.env`: `GROQ_API_KEY=your_key_here`

## ✅ Verify Everything is Running

1. **Frontend**: http://localhost:3000
2. **Backend API**: http://localhost:3001/health
3. **Vanna AI**: http://localhost:8000/health (if running)

## 🐛 Troubleshooting

### Database Connection Error
- Make sure PostgreSQL is running
- Check `DATABASE_URL` in `.env` files
- Verify database exists: `psql -U postgres -l`

### Port Already in Use
- Change port in `.env` files
- Or stop the service using the port:
  ```powershell
  # Find process using port 3000
  netstat -ano | findstr :3000
  # Kill process (replace PID)
  taskkill /PID <PID> /F
  ```

### Frontend Can't Connect to Backend
- Check `NEXT_PUBLIC_API_BASE` in `apps/web/.env.local`
- Make sure backend is running on port 3001

### Vanna AI Not Working
- Check `GROQ_API_KEY` is set in `services/vanna/.env`
- Verify Groq API key is valid
- Check Vanna AI service is running

## 📝 Next Steps

Once everything is running:
1. Visit http://localhost:3000
2. Explore the dashboard
3. Check the invoices table
4. Try the "Chat with Data" feature (requires Vanna AI)



