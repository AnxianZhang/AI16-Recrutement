import { NextFunction, Response } from "express";
import jwt from "jsonwebtoken";

import {ACCESS_TOKEN_SECRET} from "../configs/env-constants";
import {AuthenticateTokenRequest} from "./types/authentificate-token-request";
import {User} from "../models/entities/user";
import {HttpError} from "../helpers/types/http-response/http-status";
import {ErrorMessage} from "../helpers/types/http-response/error-message";
import {sendJsonResponse} from "../helpers/send-json-response";

export const authenticateToken = (req: AuthenticateTokenRequest, res: Response, next: NextFunction): void => {
    const authHeader = req.headers['authorization'];
    // get token from : "Bearer <token>"
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) {
        sendJsonResponse(res, {
            type: HttpError.NOT_FOUND,
            description: ErrorMessage.NOT_PROVIDED_TOKEN
        });
        return;
    }

    try {
        req.user = jwt.verify(token, ACCESS_TOKEN_SECRET) as User;
        const decoded = jwt.verify(token, ACCESS_TOKEN_SECRET) as User;
        (req as AuthenticateTokenRequest).user = decoded;
        next();

    } catch (e) {
        console.log(e);
        sendJsonResponse(res, {
            type: HttpError.NOT_FOUND,
            description: `${ErrorMessage.TOKEN_ERROR} OR ${ErrorMessage.NOT_PROVIDED_TOKEN}`
        });
    }
    return;
}
