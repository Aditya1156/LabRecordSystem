@echo off
echo 🚀 Starting Random Lab Experiment Record System...

REM Step 1: Check PostgreSQL
echo 📊 Step 1: Checking PostgreSQL...
pg_isready >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ PostgreSQL is not running. Please start PostgreSQL first.
    echo    On Windows: Start PostgreSQL service from Services
    pause
    exit /b 1
)

REM Step 2: Create database if not exists
echo 🗄️ Step 2: Setting up database...
psql -U postgres -tc "SELECT 1 FROM pg_database WHERE datname = 'lab_experiment_db'" | findstr "1" >nul
if %errorlevel% neq 0 (
    psql -U postgres -c "CREATE DATABASE lab_experiment_db"
)

REM Step 3: Start backend
echo 🔧 Step 3: Starting backend...
cd backend
start "Backend" cmd /c "mvn spring-boot:run"
echo Backend starting...

REM Wait for backend to start
echo ⏳ Waiting for backend to start...
timeout /t 15 /nobreak >nul

REM Test backend health
curl -s http://localhost:8080/api/actuator/health >nul
if %errorlevel% neq 0 (
    echo ❌ Backend failed to start. Check command windows.
    pause
    exit /b 1
)

echo ✅ Backend is running!

REM Step 4: Start frontend
echo 🎨 Step 4: Starting frontend...
cd ..\frontend
start "Frontend" cmd /c "npm run dev"
echo Frontend starting...

REM Wait for frontend to start
echo ⏳ Waiting for frontend to start...
timeout /t 10 /nobreak >nul

REM Test frontend
curl -s http://localhost:5173 >nul
if %errorlevel% neq 0 (
    echo ❌ Frontend failed to start. Check command windows.
    pause
    exit /b 1
)

echo ✅ Frontend is running!

echo.
echo 🎉 System is ready!
echo 📍 Frontend: http://localhost:5173
echo 📍 Backend:  http://localhost:8080
echo 🔐 Login: admin / admin123
echo.
echo Close this window to stop services, or close individual command windows.
pause
