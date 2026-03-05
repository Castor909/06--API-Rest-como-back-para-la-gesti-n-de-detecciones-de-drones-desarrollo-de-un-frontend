#!/bin/bash

# Stop script for Drone Detection System

echo "🛑 Stopping Drone Detection System..."
echo ""

# Read PIDs
if [ -f ".backend.pid" ]; then
    BACKEND_PID=$(cat .backend.pid)
    if kill -0 $BACKEND_PID 2>/dev/null; then
        kill $BACKEND_PID
        echo "✓ Backend stopped (PID: $BACKEND_PID)"
    else
        echo "⚠️  Backend process not found"
    fi
    rm .backend.pid
else
    echo "⚠️  Backend PID file not found"
fi

if [ -f ".frontend.pid" ]; then
    FRONTEND_PID=$(cat .frontend.pid)
    if kill -0 $FRONTEND_PID 2>/dev/null; then
        kill $FRONTEND_PID
        echo "✓ Frontend stopped (PID: $FRONTEND_PID)"
    else
        echo "⚠️  Frontend process not found"
    fi
    rm .frontend.pid
else
    echo "⚠️  Frontend PID file not found"
fi

# Also try to kill by port (failsafe)
echo ""
echo "Checking for processes on ports 8080 and 4200..."

# Kill process on port 8080 (Backend)
BACKEND_PORT_PID=$(lsof -ti:8080 2>/dev/null)
if [ ! -z "$BACKEND_PORT_PID" ]; then
    kill $BACKEND_PORT_PID 2>/dev/null
    echo "✓ Killed process on port 8080"
fi

# Kill process on port 4200 (Frontend)
FRONTEND_PORT_PID=$(lsof -ti:4200 2>/dev/null)
if [ ! -z "$FRONTEND_PORT_PID" ]; then
    kill $FRONTEND_PORT_PID 2>/dev/null
    echo "✓ Killed process on port 4200"
fi

echo ""
echo "✨ All servers stopped!"
