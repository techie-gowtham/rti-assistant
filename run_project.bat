@echo off
title RTI Assistant Launcher
echo ==================================================
echo         RTI ASSISTANT — LAUNCHER
echo ==================================================
echo.

:: Check for Node.js
where node >nul 2>nul
if %errorlevel% neq 0 (
    echo [ERROR] Node.js is not installed or not in PATH.
    echo Please install Node.js (v18+) to run the frontend.
    pause
    exit /b
)

:: Check for Python
where python >nul 2>nul
if %errorlevel% neq 0 (
    echo [ERROR] Python is not installed or not in PATH.
    echo Please install Python to run the backend.
    pause
    exit /b
)

echo [1/3] Starting Backend API (Flask)...
start "RTI Backend Server" cmd /k "cd backend && python app.py"

echo [2/3] Starting Frontend Dev Server (Vite)...
start "RTI Frontend Server" cmd /k "cd frontend && npm run dev"

echo.
echo ==================================================
echo  Launch Successful!
echo.
echo  - Frontend: http://localhost:3000/
echo  - Backend:  http://localhost:5000/
echo.
echo  Keep the server command prompt windows open.
echo ==================================================
echo.
pause
