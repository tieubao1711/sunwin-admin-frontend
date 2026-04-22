module.exports = {
  apps: [
    {
      name: "sunwin-frontend",
      script: "serve",
      args: "-s dist -l 5173",
      env: {
        NODE_ENV: "production"
      }
    }
  ]
};