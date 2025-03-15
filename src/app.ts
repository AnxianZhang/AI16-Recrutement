import Express from "express";
import { configDotenv } from 'dotenv';

import {configureHandlebars} from "./midlewares/handlebars";
import layoutRoute from "./controllers/routes/page-route";
import userRouter from "./controllers/routes/user-routes";


const App: Express.Express = Express();

configDotenv();
configureHandlebars(App);

App.use(Express.json());
App.use(Express.urlencoded({
    extended: true,
}));

App.use('/', layoutRoute);

App.use('/api/auth/register', userRouter);

export default App;