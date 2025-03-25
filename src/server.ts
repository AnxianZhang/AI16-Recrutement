import app from './app';
import {PORT} from "./configs/env-constants";

app.listen(PORT, (): void => {
    console.log(`Running on port ${PORT}`);
});