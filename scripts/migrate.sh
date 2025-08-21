#!/bin/bash
# Database migration script for enterprise application

# Exit immediately if any command exits with a non-zero status
set -e

# Run migrations using Sequelize CLI
npx sequelize-cli db:migrate

# Notify migration completion
echo "Database migrations completed successfully."
