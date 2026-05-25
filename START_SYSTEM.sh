#!/bin/bash

echo "🚀 Starting Random Lab Experiment Record System..."

# Step 1: Check PostgreSQL
echo "📊 Step 1: Checking PostgreSQL..."
if ! pg_isready -q; then
    echo "❌ PostgreSQL is not running. Please start PostgreSQL first."
    echo "   On macOS: brew services start postgresql"
    echo "   On Ubuntu: sudo systemctl start postgresql"
    echo "   On Windows: Start PostgreSQL service"
    exit 1
fi

# Step 2: Create database if not exists
echo "🗄️ Step 2: Setting up database..."
psql -U postgres -tc "SELECT 1 FROM pg_database WHERE datname = 'lab_experiment_db'" | grep -q 1 || \
    psql -U postgres -c "CREATE DATABASE lab_experiment_db"

# Step 3: Start backend
echo "🔧 Step 3: Starting backend..."
cd backend
mvn spring-boot:run &
BACKEND_PID=$!
echo "Backend PID: $BACKEND_PID"

# Wait for backend to start
echo "⏳ Waiting for backend to start..."
sleep 10

# Test backend health
if curl -s http://localhost:8080/api/actuator/health > /dev/null; then
    echo "✅ Backend is running!"
else
    echo "❌ Backend failed to start. Check logs above."
    kill $BACKEND_PID 2>/dev/null
    exit 1
fi

# Step 4: Start frontend
echo "🎨 Step 4: Starting frontend..."
cd ../frontend
npm run dev &
FRONTEND_PID=$!
echo "Frontend PID: $FRONTEND_PID"

# Wait for frontend to start
echo "⏳ Waiting for frontend to start..."
sleep 5

# Test frontend
if curl -s http://localhost:5173 > /dev/null; then
    echo "✅ Frontend is running!"
else
    echo "❌ Frontend failed to start. Check logs above."
    kill $BACKEND_PID $FRONTEND_PID 2>/dev/null
    exit 1
fi

echo ""
echo "🎉 System is ready!"
echo "📍 Frontend: http://localhost:5173"
echo "📍 Backend:  http://localhost:8080"
echo "🔐 Login: admin / admin123"
echo ""
echo "Press Ctrl+C to stop both services"

# Wait for user to stop
trap "echo '🛑 Stopping services...'; kill $BACKEND_PID $FRONTEND_PID 2>/dev/null; exit" INT
wait
