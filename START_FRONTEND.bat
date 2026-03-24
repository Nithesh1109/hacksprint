@echo off
REM Frontend Startup Script for Windows - Run this AFTER backend is running

echo.
echo ========================================
echo   HireChain AI Frontend - Startup Script
echo ========================================
echo.

echo Checking if backend is running on port 3001...
echo.

REM Try to connect to backend
powershell -Command "try { $response = Invoke-WebRequest -Uri 'http://localhost:3001/health' -ErrorAction Stop; Write-Host '✅ Backend is running!' } catch { Write-Host '❌ Backend NOT running on port 3001!' ; Write-Host '   Please start backend first: d:\Nithesh\Hacksprint\trustai\backend\START_BACKEND.bat' ; timeout /t 5 ; exit /b 1 }"

echo.
echo Checking Node.js version...
node --version
echo.

echo Installing dependencies...
call npm install
echo.

echo Checking environment configuration...
if exist .env (
    echo ✅ .env file found
    echo.
    type .env
    echo.
) else (
    echo ⚠️  .env file not found, creating default...
    (
        echo # API Configuration
        echo VITE_API_URL=http://localhost:3001
    ) > .env
    echo ✅ Created .env file
    echo.
)

echo ========================================
echo Starting Frontend Server...
echo ========================================
echo.
echo 📌 The app should open at: http://localhost:5173
echo 📌 Make sure backend is running on port 3001
echo.
npm run dev

pause
