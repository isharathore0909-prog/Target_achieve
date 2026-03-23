import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import apiRoutes from './routes/api.js';
import logger from './middlewares/logger.js';
import errorHandler from './middlewares/errorHandler.js';

dotenv.config();

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(logger);

// Default Route
app.get('/', (req, res) => {
    res.json({ message: 'Welcome to TARGET_ACHIEVE API', version: process.env.API_VERSION || 'v1' });
});

// API Routes
app.use('/api', apiRoutes);

// 404 Handler
app.use((req, res) => {
    res.status(404).json({ success: false, error: 'Route not found' });
});

// Global Error Handler (must be last)
app.use(errorHandler);

export default app;
