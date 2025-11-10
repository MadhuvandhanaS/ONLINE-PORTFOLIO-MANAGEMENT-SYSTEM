#!/bin/bash
# Portfolio Builder Startup Script

cd /vercel/sandbox

# Check if PM2 is running the app
if pm2 list | grep -q "portfolio-builder"; then
    echo "Portfolio Builder is already running"
    pm2 status
else
    echo "Starting Portfolio Builder..."
    pm2 start ecosystem.config.js
    pm2 save
fi

echo ""
echo "✅ Portfolio Builder is running!"
echo "📍 Access the app at: http://localhost:3000"
echo ""
echo "Useful commands:"
echo "  pm2 status              - Check app status"
echo "  pm2 logs portfolio-builder - View logs"
echo "  pm2 restart portfolio-builder - Restart app"
echo "  pm2 stop portfolio-builder - Stop app"
