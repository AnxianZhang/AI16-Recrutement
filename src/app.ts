import Express from "express";
import cookieParser from "cookie-parser";

import './configs/dotenv';
import layoutRoute from "./controllers/routes/page-routes";
import userRouter from "./controllers/routes/user-routes";
import authRouter from "./controllers/routes/auth-routes";
import {configureHandlebars} from "./configs/handlebars";
import organizationRequestRouter from "./controllers/routes/organization-request-routes";


const App: Express.Express = Express();

configureHandlebars(App);

App.use(cookieParser()); // possible to sign cookies
App.use(Express.json());
App.use(Express.urlencoded({
    extended: true, // all composed objects
}));

App.use('/', layoutRoute);

App.use('/api/auth', authRouter);
App.use('/api/user', userRouter);
App.use('/api/organizationRequest', organizationRequestRouter);

export default App;