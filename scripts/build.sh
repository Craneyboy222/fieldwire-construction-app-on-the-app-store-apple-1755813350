#!/bin/bash
# Build script for enterprise application

# Exit immediately if any command exits with a non-zero status
set -e

# Build the frontend application
cd frontend
npm install
npm run build
cd ..

# Build the backend application
cd backend
npm install
npm run build
cd ..

# Package the application
tar -czvf enterprise-app.tar.gz frontend/build backend/build

# Notify build completion
echo "Build completed successfully."
