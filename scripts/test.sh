#!/bin/bash
# Test script for enterprise application

# Exit immediately if any command exits with a non-zero status
set -e

# Run unit tests
yarn test

# Run integration tests
yarn test:integration

# Run end-to-end tests
yarn test:e2e

# Lint the codebase
yarn lint

# Security vulnerability scan
npm audit

# Notify test completion
echo "All tests completed successfully."
