module.exports = {
    apps: [
        {
            name: 'kidswear-app',
            port: 3000,
            exec_mode: 'cluster',
            instances: 'max', // Or a number, e.g., 2
            script: './.output/server/index.mjs',
            max_memory_restart: '500M', // Restart if memory exceeds 500MB
            env_file: '.env',
            env: {
                PORT: 3000,
                HOST: '0.0.0.0',
                NODE_ENV: 'production'
            }
        }
    ]
}
