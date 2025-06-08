import cookieParser from "cookie-parser";
import { default as Express, default as express, NextFunction, Request, Response } from "express";

import path from "path";
import './configs/dotenv';
import { configureHandlebars } from "./configs/handlebars";
import authRouter from "./controllers/routes/auth-routes";
import joinOrganizationRequestRouter from "./controllers/routes/join-organization-request-routes";
import organizationRequestRouter from "./controllers/routes/organization-request-routes";
import layoutRoute from "./controllers/routes/page-routes";
import userRouter from "./controllers/routes/user-routes";
import { sendJsonResponse } from "./helpers/send-json-response";
import { ErrorMessage } from "./helpers/types/http-response/error-message";
import { HttpError } from "./helpers/types/http-response/http-status";
import organizationRouter from "./controllers/routes/organization-routes";
import manageOrganizationRouter from "./controllers/routes/manage-organization-routes";
import {configureMorgan} from "./configs/morgan-logger";
import jobApplicationRouter from "./controllers/routes/job-application-routes";
import cardRouter from "./controllers/routes/card-routes";
import {globalAuthMiddleware} from "./middlewares/redirect";
import manageOrganizationRequestRouter from "./controllers/routes/manage-organization-request-routes";
import manageJoinOrganizationRequestRouter from "./controllers/routes/manage-join-organization-request-routes";

const app: Express.Express = Express();

configureHandlebars(app);
configureMorgan(app);

app.use(express.static(path.join(__dirname, '/views')));
app.use('/js', express.static(path.join(__dirname, '/views/js')));

app.use(cookieParser()); // possible to sign cookies
app.use(Express.json());
app.use(Express.urlencoded({
    extended: true, // all composed objects
}));

app.use(express.static(path.join(__dirname, '/views')));

/**
 * TO COMMENT IF HTTP APP
 */
app.use((req, res, next) => {
    if (!req.secure)
        return res.redirect('https://' + req.headers.host + req.url);
    next();
});

app.use(globalAuthMiddleware);

app.use('/', layoutRoute);
app.use('/api/auth', authRouter);
app.use('/api/user', userRouter);
app.use('/api/card', cardRouter);
app.use('/api/organizationRequest', organizationRequestRouter);
app.use('/api/manageOrganizationRequest', manageOrganizationRequestRouter);
app.use('/api/organization', organizationRouter);
app.use('/api/manageOrganization', manageOrganizationRouter);
app.use('/api/joinOrganizationRequest', joinOrganizationRequestRouter);
app.use('/api/manageJoinOrganizationRequest', manageJoinOrganizationRequestRouter);
app.use('/api/jobApplication', jobApplicationRouter);

app.use('*', (req: Request, res: Response, next: NextFunction): void => {
    sendJsonResponse(res, {
        type: HttpError.NOT_FOUND,
        description: ErrorMessage.PATH_NOT_FOUND
    });
})

export default app;