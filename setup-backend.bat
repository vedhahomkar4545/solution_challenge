@echo off
echo ========================================
echo  FairTrial AI - Backend Setup
echo ========================================
echo.

echo Creating Python virtual environment...
cd backend
python -m venv venv

echo Activating virtual environment...
call venv\Scripts\activate.bat

echo Installing Python dependencies...
pip install -r requirements.txt

echo.
echo ========================================
echo  Backend setup complete!
echo ========================================
echo.
echo  To start the backend server:
echo    cd backend
echo    venv\Scripts\activate
echo    uvicorn app.main:app --host 0.0.0.0 --port 8000 --reload
echo.
pause
