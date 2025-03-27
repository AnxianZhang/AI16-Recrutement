export const PORT: number = Number(process.env.PORT) ?? 3000;

export const DATABASE_USER: string = process.env.DATABASE_USER ?? '';
export const DATABASE_PASSWORD: string = process.env.DATABASE_PASSWORD ?? '';
export const DATABASE_HOST: string = process.env.DATABASE_HOST ?? 'localhost';
export const DATABASE_NAME: string = process.env.DATABASE_NAME ?? '';

export const ACCESS_TOKEN_SECRET: string = process.env.ACCESS_TOKEN_SECRET ?? '';
export const REFRESH_TOKEN_SECRET: string = process.env.REFRESH_TOKEN_SECRET ?? '';

export const INBOX_DIRECTORY: string = process.env.INBOX_DIRECTORY ?? '';

if (!PORT || !DATABASE_USER || !DATABASE_HOST || !DATABASE_PASSWORD || !DATABASE_NAME || !ACCESS_TOKEN_SECRET || !REFRESH_TOKEN_SECRET || !INBOX_DIRECTORY) {
    throw Error('Missing required environment variables. Check your .env file.');
}