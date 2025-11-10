# Portfolio Builder - Deployment Guide

## ✅ Deployment Status

Your Portfolio Builder application is now **deployed and running**!

### Current Status
- **Status**: ✅ Online
- **Port**: 3000
- **URL**: http://localhost:3000
- **Process Manager**: PM2 (auto-restart enabled)

## 🚀 Quick Start

The app is already running! Simply access it at:
```
http://localhost:3000
```

## 📋 Management Commands

### Check App Status
```bash
pm2 status
```

### View Logs
```bash
pm2 logs portfolio-builder
```

### Restart App
```bash
pm2 restart portfolio-builder
```

### Stop App
```bash
pm2 stop portfolio-builder
```

### Start App (if stopped)
```bash
pm2 start portfolio-builder
# OR use the startup script:
/vercel/sandbox/start-app.sh
```

## 🔄 Auto-Start Configuration

The app is configured to:
- ✅ **Auto-restart** on crashes
- ✅ **Auto-recover** from errors
- ✅ **Monitor** resource usage
- ✅ **Keep running** in the background

### Startup Script
A convenient startup script is available at `/vercel/sandbox/start-app.sh`

Run it anytime to ensure the app is running:
```bash
/vercel/sandbox/start-app.sh
```

## 🛠️ Development Commands

### Install Dependencies
```bash
npm install
```

### Development Mode
```bash
npm run dev
```

### Build for Production
```bash
npm run build
```

### Start Production Server
```bash
npm start
```

## 📁 Project Structure

```
/vercel/sandbox/
├── app/                    # Next.js app directory
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Home page
│   └── globals.css        # Global styles
├── ecosystem.config.js    # PM2 configuration
├── start-app.sh          # Startup script
├── package.json          # Dependencies
└── next.config.ts        # Next.js config
```

## 🔍 Troubleshooting

### App Not Responding?
```bash
pm2 restart portfolio-builder
```

### Check for Errors
```bash
pm2 logs portfolio-builder --err
```

### Reset Everything
```bash
pm2 delete portfolio-builder
pm2 save
/vercel/sandbox/start-app.sh
```

### Port Already in Use?
```bash
# Check what's using port 3000
lsof -i :3000
# Or change the port in package.json
```

## 📊 Monitoring

### Real-time Monitoring
```bash
pm2 monit
```

### Detailed Info
```bash
pm2 show portfolio-builder
```

## 🎯 Features

- ✅ Next.js 15.3.2 with TypeScript
- ✅ Tailwind CSS for styling
- ✅ Production-optimized build
- ✅ PM2 process management
- ✅ Auto-restart on failure
- ✅ Zero-downtime deployment ready

## 📝 Notes

- The app runs on **port 3000** by default
- PM2 keeps the app running even after terminal closes
- Configuration is saved in `ecosystem.config.js`
- Logs are stored in `~/.pm2/logs/`

## 🆘 Support

For issues or questions:
1. Check PM2 logs: `pm2 logs portfolio-builder`
2. Verify status: `pm2 status`
3. Restart if needed: `pm2 restart portfolio-builder`

---

**Last Updated**: November 10, 2025
**Status**: ✅ Deployed and Running
