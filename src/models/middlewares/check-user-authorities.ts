import {NextFunction, Response} from "express";
import {AuthenticateTokenRequest} from "../../middlewares/types/authentificate-token-request";
import {UserType} from "../entities/user";
import {HttpError} from "../../helpers/types/http-response/http-status";
import {ErrorMessage} from "../../helpers/types/http-response/error-message";
import {sendJsonResponse} from "../../helpers/send-json-response";

export const checkUserIsRecruiterOrAdmin = (req: AuthenticateTokenRequest, res: Response, next: NextFunction): void => {
    if(!req.user || (req.user.userType !== UserType.recruiter && req.user.userType !== UserType.administrator)) {
        sendJsonResponse(res, {
            type: HttpError.UNAUTHORISED,
            description: ErrorMessage.IS_NOT_RECRUITER
        });
        return;
    }

    next();
};

export const checkUserIsAdmin = (req: AuthenticateTokenRequest, res: Response, next: NextFunction): void => {
    if(!req.user || req.user.userType !== UserType.administrator) {
        sendJsonResponse(res, {
            type: HttpError.UNAUTHORISED,
            description: ErrorMessage.IS_NOT_ADMIN
        });
        return;
    }

    next();
}