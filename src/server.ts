import App from './app';
import {PORT} from "./configs/env-constants";

App.listen(PORT, (): void => {
    console.log(`Running on port ${PORT}`);
});