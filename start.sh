#!/bin/bash

# Startup script for Drone Detection System
# This script starts both backend and frontend servers

echo "========================================="
echo "🚁 Drone Detection System Startup"
echo "========================================="
echo ""

# Check if we're in the right directory
if [ ! -d "backend" ] || [ ! -d "frontend" ]; then
    echo "❌ Error: Please run this script from the project root directory"
    exit 1
fi

# Check if PHP is installed
if ! command -v php &> /dev/null; then
    echo "❌ Error: PHP is not installed"
    exit 1
fi

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Error: Node.js is not installed"
    exit 1
fi

echo "✓ PHP version: $(php -v | head -n 1)"
echo "✓ Node version: $(node -v)"
echo ""

# Start backend
echo "📦 Starting Backend API..."
cd backend

if [ ! -f "writable/database.sqlite" ]; then
    echo "⚠️  Database not found. Creating and initializing..."
    touch writable/database.sqlite
    chmod 664 writable/database.sqlite
    php spark migrate --all
    php spark db:seed ManufacturerSeeder
    echo "✓ Database initialized"
fi

# Start backend in background
php spark serve --host=0.0.0.0 > ../backend.log 2>&1 &
BACKEND_PID=$!
echo "✓ Backend started (PID: $BACKEND_PID) on http://localhost:8080"
echo "  Log file: backend.log"
echo ""

cd ..

# Start frontend
echo "🎨 Starting Frontend..."
cd frontend

if [ ! -d "node_modules" ]; then
    echo "⚠️  Dependencies not installed. Installing..."
    npm install
    echo "✓ Dependencies installed"
fi

# Start frontend in background
npm start > ../frontend.log 2>&1 &
FRONTEND_PID=$!
echo "✓ Frontend starting (PID: $FRONTEND_PID) on http://localhost:4200"
echo "  Log file: frontend.log"
echo "  (This may take a minute to compile...)"
echo ""

cd ..

# Save PIDs
echo $BACKEND_PID > .backend.pid
echo $FRONTEND_PID > .frontend.pid

echo "========================================="
echo "✨ Servers are starting!"
echo "========================================="
echo ""
echo "📝 Access points:"
echo "  Frontend: http://localhost:4200"
echo "  Backend:  http://localhost:8080"
echo "  API:      http://localhost:8080/api/v1"
echo ""
echo "📊 Logs:"
echo "  Backend:  tail -f backend.log"
echo "  Frontend: tail -f frontend.log"
echo ""
echo "🛑 To stop servers, run: ./stop.sh"
echo ""
echo "⏳ Waiting 10 seconds for servers to start..."
sleep 10

# Check if servers are running
if curl -s http://localhost:8080/api/v1/stats > /dev/null 2>&1; then
    echo "✓ Backend is responding!"
else
    echo "⚠️  Backend might still be starting... check backend.log"
fi

if curl -s http://localhost:4200 > /dev/null 2>&1; then
    echo "✓ Frontend is responding!"
else
    echo "⚠️  Frontend might still be compiling... wait a minute and check http://localhost:4200"
fi

echo ""
echo "🎉 Setup complete! Open http://localhost:4200 in your browser"
