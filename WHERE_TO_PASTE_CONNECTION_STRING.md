# 📋 Where to Paste Your Database Connection String

## Step-by-Step Guide

### Step 1: Get Your Connection String

**If using Supabase:**
1. Go to your Supabase project
2. Click **Settings** (gear icon) → **Database**
3. Scroll to **"Connection string"**
4. Select **"URI"** tab
5. Copy the connection string (looks like):
   ```
   postgresql://postgres.xxxx:[YOUR-PASSWORD]@aws-0-us-east-1.pooler.supabase.com:6543/postgres
   ```

**If using another service:**
- Copy the PostgreSQL connection string from your database provider

---

### Step 2: Update `apps/api/.env`

**File Location:** `C:\Users\LENOVO\Desktop\project1\apps\api\.env`

**What to change:**
Replace this line:
```env
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/analytics
```

With your connection string:
```env
DATABASE_URL=postgresql://postgres.xxxx:YOUR_PASSWORD@aws-0-us-east-1.pooler.supabase.com:6543/postgres
```

**Complete file should look like:**
```env
DATABASE_URL=postgresql://postgres.xxxx:YOUR_PASSWORD@aws-0-us-east-1.pooler.supabase.com:6543/postgres
PORT=3001
NODE_ENV=development
FRONTEND_URL=http://localhost:3000
VANNA_API_BASE_URL=http://localhost:8000
```

---

### Step 3: Update `services/vanna/.env`

**File Location:** `C:\Users\LENOVO\Desktop\project1\services\vanna\.env`

**What to change:**
Replace the entire content with:
```env
DATABASE_URL=postgresql+psycopg://postgres.xxxx:YOUR_PASSWORD@aws-0-us-east-1.pooler.supabase.com:6543/postgres
GROQ_API_KEY=
PORT=8000
```

**⚠️ IMPORTANT:** 
- Add `+psycopg` after `postgresql` (so it becomes `postgresql+psycopg://`)
- Use the SAME connection string as in `apps/api/.env`
- Only change `postgresql://` to `postgresql+psycopg://`

**Example:**
- In `apps/api/.env`: `postgresql://postgres.xxxx:password@host:5432/db`
- In `services/vanna/.env`: `postgresql+psycopg://postgres.xxxx:password@host:5432/db`

---

### Step 4: How to Edit the Files

**Option 1: Using Notepad**
1. Navigate to: `C:\Users\LENOVO\Desktop\project1\apps\api\`
2. Open `.env` file with Notepad
3. Replace the `DATABASE_URL` line
4. Save the file

**Option 2: Using VS Code/Cursor**
1. In your editor, open the file: `apps/api/.env`
2. Replace the `DATABASE_URL` line
3. Save (Ctrl+S)

**Option 3: Using PowerShell (Quick Edit)**
```powershell
# Edit apps/api/.env
notepad apps\api\.env

# Edit services/vanna/.env
notepad services\vanna\.env
```

---

### Step 5: Verify the Connection

After updating both files, run:

```powershell
cd C:\Users\LENOVO\Desktop\project1
npm run db:migrate
npm run db:seed
```

If you see errors, check:
- Connection string is correct
- Password doesn't have special characters that need escaping
- Database is accessible from your network

---

## Quick Reference

| File | Location | What to Update |
|------|----------|----------------|
| **Backend** | `apps/api/.env` | `DATABASE_URL=postgresql://...` |
| **Vanna AI** | `services/vanna/.env` | `DATABASE_URL=postgresql+psycopg://...` |

**Remember:**
- ✅ Same connection string in both files
- ✅ Add `+psycopg` for Vanna AI file
- ✅ Keep your password secure (don't commit .env files)

---

## Need Help?

If you're having trouble:
1. Make sure you copied the full connection string
2. Check that there are no extra spaces
3. Verify your database is running/accessible
4. See `SETUP_DATABASE_NOW.md` for more details



