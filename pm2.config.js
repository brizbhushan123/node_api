module.exports = {
  apps: [
    {
      name: '2iagency-2026',
      script: './dist/server.js',
      instances: '3',
      exec_mode: 'cluster',
      autorestart: true,
      watch: false,
      max_memory_restart: '1G',
      env: {
        NODE_ENV: 'development',
        PORT: 8082,
      },
      env_production: {
        NODE_ENV: 'production',
        PORT: 8082,
      },
      log_date_format: 'YYYY-MM-DD HH:mm:ss Z',
      error_file: './logs/pm2-error.log',
      out_file: './logs/pm2-out.log',
      combine_logs: true,
      merge_logs: true,
      kill_timeout: 3000,
      listen_timeout: 10000,
    },
  ],
};
