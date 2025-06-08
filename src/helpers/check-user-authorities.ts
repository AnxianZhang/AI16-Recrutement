import {NextFunction, Response} from "express";
import {AuthenticateTokenRequest} from "../middlewares/types/authentificate-token-request";
import {HttpError} from "./types/http-response/http-status";
import {ErrorMessage} from "./types/http-response/error-message";
import {sendJsonResponse} from "./send-json-response";
import {UserType} from "../models/entities/user";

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