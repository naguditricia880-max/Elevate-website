#!/bin/bash

# Elevate Website Deployment Script
# Deploy to AWS EC2 with ALB and Apache

set -e

DEPLOY_DIR="/var/www/elevate"
APP_NAME="elevate-website"
ENVIRONMENT="production"

echo "Starting deployment of $APP_NAME to $ENVIRONMENT environment..."

# Build React app
echo "Building React application..."
npm install
npm run build

# Create deployment directory
echo "Setting up deployment directory..."
sudo mkdir -p $DEPLOY_DIR
sudo chown -R ubuntu:ubuntu $DEPLOY_DIR

# Copy build files
echo "Copying build files..."
cp -r build/* $DEPLOY_DIR/public/

# Restart Apache
echo "Restarting Apache server..."
sudo systemctl restart apache2

# Health check
echo "Performing health check..."
curl -I http://localhost/ || echo "Health check failed"

echo "Deployment completed successfully!"
