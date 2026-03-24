@echo off
REM Backend Startup Script for Windows - Run this FIRST and alone

echo.
echo ========================================
echo   TrustAI Backend - Startup Script
echo ========================================
echo.

echo Checking Node.js version...
node --version
echo.

echo Installing dependencies...
call npm install
echo.

echo Verifying environment variables...
if exist .env (
    echo ✅ .env file found
    echo.
    echo 📝 Environment Variables:
    type .env
    echo.
) else (
    echo ❌ ERROR: .env file not found!
    echo    Please ensure .env exists in d:\Nithesh\Hacksprint\trustai\backend\
    pause
    exit /b 1
)

echo ========================================
echo Starting Backend Server on Port 3001...
echo ========================================
echo.
echo 📌 The server should show: "✅ TrustAI Backend running on port 3001"
echo.
npm run dev

pause
