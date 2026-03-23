import os from 'os';

export const getHealth = (req, res) => {
    res.json({
        success: true,
        status: 'UP',
        version: process.env.API_VERSION || 'v1',
        environment: process.env.NODE_ENV || 'production',
        uptime: `${Math.floor(process.uptime())}s`,
        hostname: os.hostname(),
        timestamp: new Date().toISOString(),
    });
};
