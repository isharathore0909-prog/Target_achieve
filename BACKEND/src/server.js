import app from './app.js';
import http from 'http';
import connectDB from './config/db.js';
import dotenv from 'dotenv';

dotenv.config();

const port = process.env.PORT || 5000;
const server = http.createServer(app);

const startServer = async () => {
  await connectDB();
  server.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`);
    console.log(`Environment: ${process.env.NODE_ENV || 'production'}`);
  });
};

startServer();
