import {NextFunction, Response} from "express";
import {AuthenticateTokenRequest} from "../../middlewares/types/authentificate-token-request";
import {HttpError} from "../../helpers/types/http-response/http-status";
import {ErrorMessage} from "../../helpers/types/http-response/error-message";
import {sendJsonResponse} from "../../helpers/send-json-response";
import {isAdmin, isRecruiter} from "../../helpers/role-utils";

export const checkUserIsRecruiterOrAdmin = (req: AuthenticateTokenRequest, res: Response, next: NextFunction): void => {
    if(!req.user || (!isRecruiter(req.user.userType) && !isAdmin(req.user.userType))) {
        sendJsonResponse(res, {
            type: HttpError.UNAUTHORISED,
            description: ErrorMessage.IS_NOT_RECRUITER
        });
        return;
    }

    next();
};

export const checkUserIsAdmin = (req: AuthenticateTokenRequest, res: Response, next: NextFunction): void => {
    if(!req.user || !isAdmin(req.user.userType)) {
        sendJsonResponse(res, {
            type: HttpError.UNAUTHORISED,
            description: ErrorMessage.IS_NOT_ADMIN
        });
        return;
    }

    next();
}