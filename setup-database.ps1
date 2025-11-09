# Database Setup Script
Write-Host "🚀 Setting up Database for Analytics Dashboard" -ForegroundColor Green
Write-Host ""

# Check if Docker is available
$dockerAvailable = $false
try {
    $null = docker --version 2>&1
    if ($LASTEXITCODE -eq 0 -or $?) {
        $dockerAvailable = $true
        $dockerVersion = docker --version
        Write-Host "✅ Docker found: $dockerVersion" -ForegroundColor Green
    }
} catch {
    Write-Host "❌ Docker not found" -ForegroundColor Yellow
}

# Check if PostgreSQL is running locally
$pgRunning = Test-NetConnection -ComputerName localhost -Port 5432 -InformationLevel Quiet -WarningAction SilentlyContinue

if ($dockerAvailable) {
    Write-Host ""
    Write-Host "🐳 Using Docker to start PostgreSQL..." -ForegroundColor Cyan
    Write-Host ""
    
    # Start PostgreSQL with Docker Compose
    docker compose up -d
    
    if ($LASTEXITCODE -eq 0) {
        Write-Host "✅ PostgreSQL started with Docker" -ForegroundColor Green
        Write-Host "⏳ Waiting for database to be ready..." -ForegroundColor Yellow
        Start-Sleep -Seconds 5
        
        Write-Host ""
        Write-Host "📊 Setting up database schema..." -ForegroundColor Cyan
        npm run db:migrate
        
        if ($LASTEXITCODE -eq 0) {
            Write-Host ""
            Write-Host "🌱 Seeding database with test data..." -ForegroundColor Cyan
            npm run db:seed
            
            if ($LASTEXITCODE -eq 0) {
                Write-Host ""
                Write-Host "✅ Database setup complete!" -ForegroundColor Green
                Write-Host ""
                Write-Host "🎉 Your application is ready to use!" -ForegroundColor Green
                Write-Host "   Frontend: http://localhost:3000" -ForegroundColor Cyan
                Write-Host "   Backend:  http://localhost:3001" -ForegroundColor Cyan
            } else {
                Write-Host "❌ Failed to seed database" -ForegroundColor Red
            }
        } else {
            Write-Host "❌ Failed to run migrations" -ForegroundColor Red
        }
    } else {
        Write-Host "❌ Failed to start PostgreSQL with Docker" -ForegroundColor Red
        Write-Host "   Please check Docker Desktop is running" -ForegroundColor Yellow
    }
} elseif ($pgRunning) {
    Write-Host "✅ PostgreSQL is already running on localhost:5432" -ForegroundColor Green
    Write-Host ""
    Write-Host "📊 Setting up database schema..." -ForegroundColor Cyan
    npm run db:migrate
    
    if ($LASTEXITCODE -eq 0) {
        Write-Host "🌱 Seeding database with test data..." -ForegroundColor Cyan
        npm run db:seed
        
        if ($LASTEXITCODE -eq 0) {
            Write-Host "✅ Database setup complete!" -ForegroundColor Green
        }
    }
} else {
    Write-Host ""
    Write-Host "❌ PostgreSQL is not running" -ForegroundColor Red
    Write-Host ""
    Write-Host "Please choose one of the following options:" -ForegroundColor Yellow
    Write-Host ""
    Write-Host "Option 1: Install Docker Desktop (Recommended)" -ForegroundColor Cyan
    Write-Host "   1. Download from: https://www.docker.com/products/docker-desktop/"
    Write-Host "   2. Install and restart your computer"
    Write-Host "   3. Run this script again"
    Write-Host ""
    Write-Host "Option 2: Install PostgreSQL locally" -ForegroundColor Cyan
    Write-Host "   1. Download from: https://www.postgresql.org/download/windows/"
    Write-Host "   2. Install with default settings"
    Write-Host "   3. Create database: CREATE DATABASE analytics;"
    Write-Host "   4. Update apps/api/.env with your password"
    Write-Host "   5. Run: npm run db:migrate && npm run db:seed"
    Write-Host ""
    Write-Host "Option 3: Use a cloud database (Supabase/Neon)" -ForegroundColor Cyan
    Write-Host "   1. Create free account at https://supabase.com"
    Write-Host "   2. Create new project"
    Write-Host "   3. Copy connection string"
    Write-Host "   4. Update DATABASE_URL in apps/api/.env and services/vanna/.env"
    Write-Host "   5. Run: npm run db:migrate && npm run db:seed"
    Write-Host ""
    Write-Host "See QUICK_START.md for detailed instructions" -ForegroundColor Yellow
}

