import Express, {NextFunction, Request, Response} from "express";
import cookieParser from "cookie-parser";

import './configs/dotenv';
import layoutRoute from "./controllers/routes/page-routes";
import userRouter from "./controllers/routes/user-routes";
import authRouter from "./controllers/routes/auth-routes";
import {configureHandlebars} from "./configs/handlebars";
import organizationRequestRouter from "./controllers/routes/organization-request-routes";
import {HttpError} from "./middlewares/types/http-status";
import {ErrorMessages} from "./middlewares/types/error-messages";
import {sendResponse} from "./helpers/send-response";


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
    sendResponse(res, {
        type: HttpError.NOT_FOUND,
        description: ErrorMessages.PATH_NOT_FOUND
    });
})

export default app;