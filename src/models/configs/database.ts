import mysql, { Pool } from 'mysql2/promise';
import { databaseHost, databaseName, databasePassword, databaseUser } from './constants/database-info';

let pool: Pool | null = null;

export const connectDatabase = async () => {
    if (!pool) {
        pool = mysql.createPool({
            host: databaseHost,
            user: databaseUser,
            password: databasePassword,
            database: databaseName,
            waitForConnections: true,
            connectionLimit: 10,
            queueLimit: 0
        });
    }

    return pool;
};

export const disconnectDatabase = async () => {
    if (pool) {
        await pool.end();
        pool = null;
    }
};

export const toSQLValues = (...values: any[]): any[] => values.map(value => value ?? null);