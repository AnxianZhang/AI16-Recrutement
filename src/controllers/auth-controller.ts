import { NextFunction, Request, Response } from "express";
import { UserEssentialData } from "../models/entities/user";
import jwt from "jsonwebtoken";
import {ACCESS_TOKEN_SECRET, REFRESH_TOKEN_SECRET} from "../configs/env-constants";
import * as AuthService from "../models/services/auth-service";
import { HttpError, HttpSuccess } from "../helpers/types/http-response/http-status";
import { sendJsonResponse } from "../helpers/send-json-response";
import { SuccessMessages, ErrorMessage } from "../helpers/types/http-response/error-message";
import {Ai16Exception} from "../helpers/types/http-response/ai16-Exception";

const generateNewAccessToken = (user: UserEssentialData) => {
    return jwt.sign(user, ACCESS_TOKEN_SECRET, {expiresIn: '30m'});
}

export const register = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    const {email, password, firstName, lastName, phoneNumber} = req.body;

    try {
        await AuthService.register(email, password, firstName, lastName, phoneNumber);
        sendJsonResponse(res, {
            type: HttpSuccess.ACCEPTED,
            description: SuccessMessages.REGISTERED,
        });

    } catch (e) {
        sendJsonResponse(res, {...Ai16Exception.getError(e)});
    }
}

export const login = async (req: Request, res: Response): Promise<void> => {
    const { email, password } = req.body;

    try {
        const {idPerson, userType} = await AuthService.login(email, password);
        const user: UserEssentialData = {idPerson, email, password, userType};

        const accessToken: string = generateNewAccessToken(user);
        const refreshToken: string = jwt.sign(user, REFRESH_TOKEN_SECRET); // is manually handled

        res.cookie('refreshAccessToken', refreshToken, {
            httpOnly: true,  // protect to XSS
            //secure: true,    // use HTTPS, and only accessible in HTTPS
            sameSite: "strict", // prevent from CSRF
            path: "/api/user/auth/refresh", // the cookie will be sent to this path
        });
        sendJsonResponse(res,{
            type: HttpSuccess.CREATED,
            description: SuccessMessages.LOGIN,
            contents: {
                accessToken: accessToken,
                refreshToken: refreshToken
            }
        });

    } catch (e) {
        sendJsonResponse(res, {...Ai16Exception.getError(e)});
    }
}

export const logout = async (req: Request, res: Response): Promise<void> => {
    try {
        const token = req.cookies?.refreshAccessToken;

        if (!token) {
            sendJsonResponse(res, {
                type: HttpError.NOT_FOUND,
                description: ErrorMessage.NOT_PROVIDED_TOKEN
            });
            return;
        }

        // TODO: to be tested in front
        res.clearCookie('refreshAccessToken');
        sendJsonResponse(res, {
            type: HttpSuccess.OK,
            description: SuccessMessages.DISCONNECT
        });

    } catch (e) {
        sendJsonResponse(res, {...Ai16Exception.getError(e)});
    }
}

export const refreshAccessToken = async (req: Request, res: Response): Promise<void> => {
    const token: string = req.cookies?.refreshAccessToken;

    if (!token) {
        sendJsonResponse(res, {
            type: HttpError.INTERNAL_SERVER_ERROR,
            description: ErrorMessage.NOT_PROVIDED_TOKEN
        });
        return;
    }

    try {
        const { email, password, userType } = jwt.verify(token, REFRESH_TOKEN_SECRET) as UserEssentialData;
        const newAccessToken: string = generateNewAccessToken({ email, password, userType });

        res.status(HttpSuccess.CREATED.status).json({accessToken: newAccessToken});

    } catch (e) {
        sendJsonResponse(res, {...Ai16Exception.getError(e)});
    }
}