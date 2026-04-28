@echo off
echo ========================================
echo  FairTrial AI - Starting All Services
echo ========================================
echo.

echo [1/3] Starting Backend Server...
cd backend
start "FairTrial Backend" cmd /k "python -m uvicorn app.main:app --host 0.0.0.0 --port 8000 --reload"
timeout /t 3 /nobreak >nul

echo [2/3] Starting Frontend Development Server...
cd ..\frontend
start "FairTrial Frontend" cmd /k "npm run dev"
timeout /t 5 /nobreak >nul

echo [3/3] Opening Application...
timeout /t 3 /nobreak >nul
start http://localhost:3000

echo.
echo ========================================
echo  FairTrial AI is now running!
echo ========================================
echo.
echo  Frontend: http://localhost:3000
echo  Backend API: http://localhost:8000
echo  API Docs: http://localhost:8000/docs
echo.
echo  Press any key to exit...
pause >nul
