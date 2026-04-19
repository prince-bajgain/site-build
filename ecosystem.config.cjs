module.exports = {
  apps: [
    {
      name: "sajilo-sewa-app-3001",
      script: "node_modules/next/dist/bin/next",
      args: "start -p 3001",
      autorestart: true,
      watch: false,
      env: {
        PM2_DOTENV: true,
        NODE_ENV: "production",
        NEXT_PUBLIC_FRONTEND_URL: "https://templates.hamroyouthit.com/",
      }
    }
  ]
}
