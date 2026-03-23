import pg from 'pg';
import dotenv from 'dotenv';
dotenv.config();

const { Pool } = pg;
const pool = new Pool({
    host: process.env.DB_HOST,
    port: parseInt(process.env.DB_PORT),
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
});

async function checkNonNumeric() {
    try {
        const res = await pool.query(`
            SELECT DISTINCT "District_id" 
            FROM api_nursery_grampanchayatlist 
            WHERE "District_id" !~ '^[0-9]+$'
        `);
        console.log("Non-numeric District IDs found:");
        console.table(res.rows);
    } catch (err) {
        console.error(err);
    } finally {
        await pool.end();
    }
}

checkNonNumeric();
