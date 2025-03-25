import Express from "express";
import cookieParser from "cookie-parser";

import './configs/dotenv';
import layoutRoute from "./controllers/routes/page-routes";
import userRouter from "./controllers/routes/user-routes";
import authRouter from "./controllers/routes/auth-routes";
import {configureHandlebars} from "./configs/handlebars";
import organizationRequestRouter from "./controllers/routes/organization-request-routes";


const app: Express.Express = Express();

configureHandlebars(app);

app.use(cookieParser()); // possible to sign cookies
app.use(Express.json());
app.use(Express.urlencoded({
    extended: true, // all composed objects
}));

app.use('/', layoutRoute);

app.use('/api/auth', authRouter);
app.use('/api/user', userRouter);
app.use('/api/organizationRequest', organizationRequestRouter);

export default app;