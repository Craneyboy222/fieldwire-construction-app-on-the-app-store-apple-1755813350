#!/bin/bash
# Deployment script for enterprise application

# Exit immediately if any command exits with a non-zero status
set -e

# Pull latest changes from the repository
git pull origin main

# Install dependencies
yarn install

# Run database migrations
./scripts/migrate.sh

# Build the application
./scripts/build.sh

# Restart the application
pm2 restart enterprise-app

# Clear cache and temporary files
rm -rf tmp/*

# Notify successful deployment
echo "Deployment completed successfully."
