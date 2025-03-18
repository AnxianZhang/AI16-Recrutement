import Express from "express";

import './configs/dotenv';
import layoutRoute from "./controllers/routes/page-routes";
import userRouter from "./controllers/routes/user-routes";
import {configureHandlebars} from "./configs/handlebars";


const App: Express.Express = Express();

configureHandlebars(App);

App.use(Express.json());
App.use(Express.urlencoded({
    extended: true,
}));

App.use('/', layoutRoute);

App.use('/api/auth', userRouter);

export default App;