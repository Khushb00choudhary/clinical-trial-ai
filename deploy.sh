#!/bin/bash

# Clinical Trial AI Generator - Deployment Script
# This script helps set up and run the project

set -e

echo "🚀 Clinical Trial AI Generator - Deployment Script"
echo "=================================================="

# Check if Python is installed
if ! command -v python3 &> /dev/null; then
    echo "❌ Python 3 is not installed. Please install Python 3.8+ first."
    exit 1
fi

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 18+ first."
    exit 1
fi

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    echo "❌ npm is not installed. Please install npm first."
    exit 1
fi

echo "✅ Prerequisites check passed"

# Function to setup backend
setup_backend() {
    echo ""
    echo "🔧 Setting up Backend (FastAPI)..."
    cd backend
    
    # Create virtual environment if it doesn't exist
    if [ ! -d "venv" ]; then
        echo "Creating Python virtual environment..."
        python3 -m venv venv
    fi
    
    # Activate virtual environment
    echo "Activating virtual environment..."
    source venv/bin/activate 2>/dev/null || source venv/Scripts/activate 2>/dev/null
    
    # Install dependencies
    echo "Installing Python dependencies..."
    pip install -r requirements.txt
    
    echo "✅ Backend setup completed"
    cd ..
}

# Function to setup frontend
setup_frontend() {
    echo ""
    echo "🔧 Setting up Frontend (Next.js)..."
    cd frontend
    
    # Install dependencies
    echo "Installing Node.js dependencies..."
    npm install
    
    # Create environment file if it doesn't exist
    if [ ! -f ".env.local" ]; then
        echo "Creating environment file..."
        cp env.example .env.local
        echo "✅ Environment file created. You can edit .env.local to change the backend URL."
    fi
    
    echo "✅ Frontend setup completed"
    cd ..
}

# Function to start backend
start_backend() {
    echo ""
    echo "🚀 Starting Backend Server..."
    cd backend
    
    # Activate virtual environment
    source venv/bin/activate 2>/dev/null || source venv/Scripts/activate 2>/dev/null
    
    echo "Starting FastAPI server on http://localhost:8000"
    echo "Press Ctrl+C to stop the server"
    echo ""
    
    python main.py
}

# Function to start frontend
start_frontend() {
    echo ""
    echo "🚀 Starting Frontend Server..."
    cd frontend
    
    echo "Starting Next.js development server on http://localhost:3000"
    echo "Press Ctrl+C to stop the server"
    echo ""
    
    npm run dev
}

# Function to run tests
run_tests() {
    echo ""
    echo "🧪 Running API Tests..."
    cd backend
    
    # Activate virtual environment
    source venv/bin/activate 2>/dev/null || source venv/Scripts/activate 2>/dev/null
    
    # Install requests if not available
    pip install requests 2>/dev/null || true
    
    echo "Running test script..."
    python test_api.py
    
    cd ..
}

# Main menu
show_menu() {
    echo ""
    echo "📋 Available Options:"
    echo "1. Setup Backend"
    echo "2. Setup Frontend"
    echo "3. Setup Both (Backend + Frontend)"
    echo "4. Start Backend Server"
    echo "5. Start Frontend Server"
    echo "6. Run Tests"
    echo "7. Setup and Start Everything"
    echo "8. Exit"
    echo ""
    read -p "Choose an option (1-8): " choice
    
    case $choice in
        1)
            setup_backend
            show_menu
            ;;
        2)
            setup_frontend
            show_menu
            ;;
        3)
            setup_backend
            setup_frontend
            show_menu
            ;;
        4)
            start_backend
            ;;
        5)
            start_frontend
            ;;
        6)
            run_tests
            show_menu
            ;;
        7)
            echo "🚀 Setting up and starting everything..."
            setup_backend
            setup_frontend
            echo ""
            echo "✅ Setup completed! Starting servers..."
            echo ""
            echo "📱 Open a new terminal and run: ./deploy.sh"
            echo "Then choose option 4 to start the backend in one terminal"
            echo "And option 5 to start the frontend in another terminal"
            echo ""
            echo "🌐 Access your application at:"
            echo "   Frontend: http://localhost:3000"
            echo "   Backend:  http://localhost:8000"
            echo "   API Docs: http://localhost:8000/docs"
            ;;
        8)
            echo "👋 Goodbye!"
            exit 0
            ;;
        *)
            echo "❌ Invalid option. Please choose 1-8."
            show_menu
            ;;
    esac
}

# Check if running in interactive mode
if [ "$1" = "--non-interactive" ]; then
    # Non-interactive mode for CI/CD
    setup_backend
    setup_frontend
    echo "✅ Setup completed successfully!"
else
    # Interactive mode
    show_menu
fi
