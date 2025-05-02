import app from './app';
import { PORT } from "./configs/env-constants";
import { disconnectDatabase } from './models/configs/database';

app.listen(PORT, (): void => {
    console.log(`Running on port ${PORT}`);
});

process.on('SIGINT', async () => {
    console.log('Closing database pool...');
    await disconnectDatabase();
    process.exit();
});