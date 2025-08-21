#!/bin/bash
# Setup script for enterprise application

# Exit immediately if any command exits with a non-zero status
set -e

# Update package lists
apt-get update

# Install Node.js and npm
curl -sL https://deb.nodesource.com/setup_14.x | bash -
apt-get install -y nodejs

# Install PostgreSQL
apt-get install -y postgresql postgresql-contrib

# Install AWS CLI
apt-get install -y awscli

# Install Firebase CLI
curl -sL https://firebase.tools | bash

# Install global npm packages
npm install -g yarn pm2

# Navigate to the project directory
cd /path/to/your/project

# Install project dependencies
yarn install

# Setup environment variables
echo "Setting up environment variables"
cp .env.example .env

# Initialize the database
sudo -u postgres psql -c "CREATE DATABASE enterprise_app;"

# Run database migrations
./scripts/migrate.sh

# Seed the database
./scripts/seed.sh

# Build the application
./scripts/build.sh

# Start the application
pm2 start server.js --name enterprise-app
