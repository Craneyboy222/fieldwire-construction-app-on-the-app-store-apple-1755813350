#!/bin/bash
# Database seeding script for enterprise application

# Exit immediately if any command exits with a non-zero status
set -e

# Run seeds using Sequelize CLI
npx sequelize-cli db:seed:all

# Notify seeding completion
echo "Database seeding completed successfully."
