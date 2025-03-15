import dotenv from 'dotenv';

dotenv.config({ path: './src/.env' });

export const databaseUser = process.env.DATABASE_USER ?? '';
export const databasePassword = process.env.DATABASE_PASSWORD ?? '';
export const databaseHost = process.env.DATABASE_HOST ?? 'localhost';
export const databaseName = process.env.DATABASE_NAME ?? '';
