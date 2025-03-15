import { createServer } from 'http';
import app from './app';
import { configDotenv } from 'dotenv';

configDotenv();

const server = createServer(app);
const PORT: number = 3000;

server.listen(PORT, () => {
    console.log(`Running on port ${PORT}`);
});

export default app;