import {NextFunction, Response} from "express";
import {AuthenticateTokenRequest} from "../../middlewares/types/authentificate-token-request";
import {HttpError} from "../../helpers/types/http-response/http-status";
import {ErrorMessage} from "../../helpers/types/http-response/error-message";
import {sendJsonResponse} from "../../helpers/send-json-response";
import {UserType} from "../entities/user";

export const checkUserRole = (...roles : UserType[]) => {
    return (req: AuthenticateTokenRequest, res: Response, next: NextFunction): void => {
        if(!req.user || !roles.includes(req.user.userType)) {
            sendJsonResponse(res, {
                type: HttpError.UNAUTHORISED,
                description: ErrorMessage.INCORRECT_ROLE,
            });
            return;
        }

        next();
    }
}