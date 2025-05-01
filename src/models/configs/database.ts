import mysql, {Pool} from 'mysql2/promise';
import {DATABASE_HOST, DATABASE_NAME, DATABASE_PASSWORD, DATABASE_USER} from "../../configs/env-constants";

let pool: Pool | null = null;

export const connectDatabase = async () => {
    if (!pool) {
        pool = mysql.createPool({
            host: DATABASE_HOST,
            user: DATABASE_USER,
            password: DATABASE_PASSWORD,
            database: DATABASE_NAME,
            waitForConnections: true,
            connectionLimit: 10,
            queueLimit: 0
        });
    }

    return pool;
};

export const disconnectDatabase = async () => {
    if (pool) {
        // await pool.end();
        // pool = null;
    }
};

export const toSQLValues = (...values: any[]): any[] => values.map(value => value ?? null);