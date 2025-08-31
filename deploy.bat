@echo off
setlocal enabledelayedexpansion

REM Clinical Trial AI Generator - Windows Deployment Script
REM This script helps set up and run the project on Windows

echo 🚀 Clinical Trial AI Generator - Windows Deployment Script
echo ========================================================

REM Check if Python is installed
python --version >nul 2>&1
if errorlevel 1 (
    echo ❌ Python is not installed. Please install Python 3.8+ first.
    pause
    exit /b 1
)

REM Check if Node.js is installed
node --version >nul 2>&1
if errorlevel 1 (
    echo ❌ Node.js is not installed. Please install Node.js 18+ first.
    pause
    exit /b 1
)

REM Check if npm is installed
npm --version >nul 2>&1
if errorlevel 1 (
    echo ❌ npm is not installed. Please install npm first.
    pause
    exit /b 1
)

echo ✅ Prerequisites check passed

:menu
echo.
echo 📋 Available Options:
echo 1. Setup Backend
echo 2. Setup Frontend
echo 3. Setup Both (Backend + Frontend)
echo 4. Start Backend Server
echo 5. Start Frontend Server
echo 6. Run Tests
echo 7. Setup and Start Everything
echo 8. Exit
echo.
set /p choice="Choose an option (1-8): "

if "%choice%"=="1" goto setup_backend
if "%choice%"=="2" goto setup_frontend
if "%choice%"=="3" goto setup_both
if "%choice%"=="4" goto start_backend
if "%choice%"=="5" goto start_frontend
if "%choice%"=="6" goto run_tests
if "%choice%"=="7" goto setup_everything
if "%choice%"=="8" goto exit
echo ❌ Invalid option. Please choose 1-8.
goto menu

:setup_backend
echo.
echo 🔧 Setting up Backend (FastAPI)...
cd backend

REM Create virtual environment if it doesn't exist
if not exist "venv" (
    echo Creating Python virtual environment...
    python -m venv venv
)

REM Activate virtual environment
echo Activating virtual environment...
call venv\Scripts\activate.bat

REM Install dependencies
echo Installing Python dependencies...
pip install -r requirements.txt

echo ✅ Backend setup completed
cd ..
goto menu

:setup_frontend
echo.
echo 🔧 Setting up Frontend (Next.js)...
cd frontend

REM Install dependencies
echo Installing Node.js dependencies...
npm install

REM Create environment file if it doesn't exist
if not exist ".env.local" (
    echo Creating environment file...
    copy env.example .env.local
    echo ✅ Environment file created. You can edit .env.local to change the backend URL.
)

echo ✅ Frontend setup completed
cd ..
goto menu

:setup_both
call :setup_backend
call :setup_frontend
goto menu

:start_backend
echo.
echo 🚀 Starting Backend Server...
cd backend

REM Activate virtual environment
call venv\Scripts\activate.bat

echo Starting FastAPI server on http://localhost:8000
echo Press Ctrl+C to stop the server
echo.

python main.py
cd ..
goto menu

:start_frontend
echo.
echo 🚀 Starting Frontend Server...
cd frontend

echo Starting Next.js development server on http://localhost:3000
echo Press Ctrl+C to stop the server
echo.

npm run dev
cd ..
goto menu

:run_tests
echo.
echo 🧪 Running API Tests...
cd backend

REM Activate virtual environment
call venv\Scripts\activate.bat

REM Install requests if not available
pip install requests >nul 2>&1

echo Running test script...
python test_api.py

cd ..
goto menu

:setup_everything
echo 🚀 Setting up and starting everything...
call :setup_backend
call :setup_frontend
echo.
echo ✅ Setup completed! Starting servers...
echo.
echo 📱 Open a new Command Prompt and run: deploy.bat
echo Then choose option 4 to start the backend in one window
echo And option 5 to start the frontend in another window
echo.
echo 🌐 Access your application at:
echo    Frontend: http://localhost:3000
echo    Backend:  http://localhost:8000
echo    API Docs: http://localhost:8000/docs
echo.
pause
goto menu

:exit
echo 👋 Goodbye!
pause
exit /b 0
