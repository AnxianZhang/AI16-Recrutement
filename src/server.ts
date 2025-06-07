import app from './app';
import { PORT } from "./configs/env-constants";
import { disconnectDatabase } from './models/configs/database';
import https from "https";
import fs from "fs";

/**
 * HTTP APP
 */
// app.listen(PORT, (): void => {
//     console.log(`Running on port ${PORT}`);
// });

/**
 * HTTPS APP
 */
const options = {
    key: fs.readFileSync('src/.ssl/server.key'),
    cert: fs.readFileSync('src/.ssl/server.cert')
};

https.createServer(options, app).listen(PORT, (): void => {
    console.log(`Running on port ${PORT}`);
});

process.on('SIGINT', async () => {
    console.log('Closing database pool...');
    await disconnectDatabase();
    process.exit();
});