import { NextFunction, Request, Response } from "express";
import { UserEssentialData } from "../models/entities/user";
import jwt from "jsonwebtoken";
import {ACCESS_TOKEN_SECRET, REFRESH_TOKEN_SECRET} from "../configs/env-constants";
import * as AuthService from "../models/services/auth-service";
import { HttpError, HttpSuccess } from "../helpers/types/http-response/http-status";
import { sendResponse } from "../helpers/send-response";
import { SuccessMessages, getErrorMessage, ErrorMessages } from "../helpers/types/http-response/error-messages";

const generateNewAccessToken = (user: UserEssentialData) => {
    return jwt.sign(user, ACCESS_TOKEN_SECRET, {expiresIn: '30m'});
}

export const register = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    const {email, password, firstName, lastName, phoneNumber} = req.body;

    try {
        await AuthService.register(email, password, firstName, lastName, phoneNumber);
        sendResponse(res, {
            type: HttpSuccess.ACCEPTED,
            description: SuccessMessages.REGISTERED,
        });
    } catch (e) {
        console.error(e)
        sendResponse(res, {
            type: HttpError.CONFLICT,
            description: getErrorMessage(e)
        });
    }
}

export const login = async (req: Request, res: Response): Promise<void> => {
    const { email, password } = req.body;

    try {
        const {idPerson, userType} = await AuthService.login(email, password);
        const user: UserEssentialData = {idPerson, email, password, userType};

        const accessToken: string = generateNewAccessToken(user);
        const refreshToken: string = jwt.sign(user, REFRESH_TOKEN_SECRET); // is manually handled

        res.status(HttpSuccess.CREATED.status)
            .cookie('refreshAccessToken', refreshToken, {
                httpOnly: true,  // protect to XSS
                //secure: true,    // use HTTPS, and only accessible in HTTPS
                sameSite: "strict", // prevent from CSRF
                path: "/api/user/auth/refresh", // the cookie will be sent to this path
            })
            .json({
                contents: {
                    accessToken: accessToken,
                    refreshToken: refreshToken
                }
            })
    } catch (e) {
        sendResponse(res, {
            type: HttpError.NOT_ACCEPTABLE,
            description: getErrorMessage(e)
        });
    }
}

export const logout = async (req: Request, res: Response): Promise<void> => {
    try {
        const token = req.cookies?.refreshAccessToken;

        if (!token) {
            sendResponse(res, {
                type: HttpError.NOT_FOUND,
                description: ErrorMessages.NOT_PROVIDED_TOKEN
            });
            return;
        }

        // TODO: to be tested in front
        res.status(HttpSuccess.OK.status)
            .clearCookie('refreshAccessToken')
            .json({
                contents: {
                    description: SuccessMessages.DISCONNECT
                }
            })
    } catch
        (e) {
        console.error(e)
        sendResponse(res, {
            type: HttpError.INTERNAL_SERVER_ERROR,
            description: getErrorMessage(e)
        });
    }
}

export const refreshAccessToken = async (req: Request, res: Response): Promise<void> => {
    const token: string = req.cookies?.refreshAccessToken;

    if (!token) {
        sendResponse(res, {
            type: HttpError.INTERNAL_SERVER_ERROR,
            description: ErrorMessages.NOT_PROVIDED_TOKEN
        });
        return;
    }

    try {
        const { email, password, userType } = jwt.verify(token, REFRESH_TOKEN_SECRET) as UserEssentialData;
        const newAccessToken: string = generateNewAccessToken({ email, password, userType });

        res.status(HttpSuccess.CREATED.status).json({accessToken: newAccessToken});
    } catch (e) {
        console.error(e);
        sendResponse(res, {
            type: HttpError.INTERNAL_SERVER_ERROR,
            description: ErrorMessages.TOKEN_ERROR
        });
    }
}