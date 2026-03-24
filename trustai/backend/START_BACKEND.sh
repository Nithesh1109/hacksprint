#!/bin/bash
# Backend Startup Script - Run this FIRST and alone

echo "🚀 Starting TrustAI Backend..."
echo ""
echo "Checking Node.js..."
node --version

echo ""
echo "Installing dependencies..."
npm install

echo ""
echo "Verifying environment variables..."
if [ -f .env ]; then
  echo "✅ .env file found"
  echo "📝 Contents:"
  cat .env
else
  echo "❌ .env file not found!"
  exit 1
fi

echo ""
echo "Starting server..."
npm run dev
