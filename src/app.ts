import Express, {NextFunction, Request, Response} from "express";
import cookieParser from "cookie-parser";

import './configs/dotenv';
import layoutRoute from "./controllers/routes/page-routes";
import userRouter from "./controllers/routes/user-routes";
import authRouter from "./controllers/routes/auth-routes";
import {configureHandlebars} from "./configs/handlebars";
import organizationRequestRouter from "./controllers/routes/organization-request-routes";
import {exceptionHandler} from "./middlewares/excetion-handler";
import {HttpError} from "./middlewares/types/http-status";
import {ApplicationError} from "./middlewares/types/application-error";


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

app.use('*', (req: Request, res: Response, next: NextFunction): void => {
    next(new ApplicationError("Not found", HttpError.NOT_FOUND, "The provided URL does not exist"));
})
app.use(exceptionHandler);

export default app;