import pkg from 'pg';
const { Pool } = pkg;
import dotenv from 'dotenv';
dotenv.config();

const pool = new Pool({
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
});

export const connectDB = async () => {
    try {
        const client = await pool.connect();
        console.log('[DB] PostgreSQL connected successfully to', process.env.DB_NAME);
        client.release();
    } catch (error) {
        console.error('[DB] PostgreSQL Connection failed:', error.message);
        process.exit(1);
    }
};

export const query = (text, params) => pool.query(text, params);
export default connectDB;
