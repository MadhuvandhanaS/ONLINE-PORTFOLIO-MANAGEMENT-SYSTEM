module.exports = {
  apps: [{
    name: 'portfolio-builder',
    script: 'npm',
    args: 'start',
    cwd: '/vercel/sandbox',
    instances: 1,
    autorestart: true,
    watch: false,
    max_memory_restart: '1G',
    env: {
      NODE_ENV: 'production',
      PORT: 3000
    }
  }]
}
