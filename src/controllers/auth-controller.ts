import { CookieOptions, NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";
import { ACCESS_TOKEN_SECRET, REFRESH_TOKEN_SECRET } from "../configs/env-constants";
import { sendJsonResponse } from "../helpers/send-json-response";
import { Ai16Exception } from "../helpers/types/http-response/ai16-Exception";
import { ErrorMessage, SuccessMessages } from "../helpers/types/http-response/error-message";
import { HttpError, HttpSuccess } from "../helpers/types/http-response/http-status";
import { AuthenticateTokenRequest } from "../middlewares/types/authentificate-token-request";
import { UserEssentialData } from "../models/entities/user";
import * as AuthService from "../models/services/auth-service";
import { isUserActive } from "../helpers/status-utils";
import { getUrlByRole } from "../helpers/url-by-role";

const cookieOptions: CookieOptions = {
    httpOnly: true,  // protect to XSS
    sameSite: 'strict', // prevent from CSRF
    //path: '/api/user/auth/refresh', // the cookie will be sent to this path
};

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
    const {email, password} = req.body;

    try {
        const {idPerson, userType, status} = await AuthService.login(email, password);
        const user: UserEssentialData = {idPerson, email, password, userType, status};

        const accessToken: string = generateNewAccessToken(user);
        const refreshToken: string = jwt.sign(user, REFRESH_TOKEN_SECRET); // is manually handled

        if (!isUserActive(user.status)){
            sendJsonResponse(res, {
                type: HttpError.BAD_REQUEST,
                description: ErrorMessage.BANNED,
            });
            return;
        }

        res.cookie('accessToken', accessToken, cookieOptions)
            .cookie('refreshToken', refreshToken, cookieOptions);

        sendJsonResponse(res, {
            type: HttpSuccess.CREATED,
            description: SuccessMessages.LOGIN,
            contents: {
                url: getUrlByRole(userType),
            }
        });
    } catch (e) {
        sendJsonResponse(res, {...Ai16Exception.getError(e)});
    }
}

export const logout = async (req: AuthenticateTokenRequest, res: Response): Promise<void> => {
    try {
        const refreshToken = req.cookies?.refreshToken;
        const accessToken = req.cookies?.accessToken;

        if (!accessToken && !refreshToken) {
            sendJsonResponse(res, {
                type: HttpError.NOT_FOUND,
                description: ErrorMessage.NOT_PROVIDED_TOKEN
            });
            return;
        }

        // TODO: to be tested in front
        res.clearCookie('accessToken').clearCookie('refreshToken')

        sendJsonResponse(res, {
            type: HttpSuccess.OK,
            description: SuccessMessages.LOGIN,
            contents: {
                url: `/`,
            }
        });

    } catch (e) {
        sendJsonResponse(res, {...Ai16Exception.getError(e)});
    }
}

export const refreshAccessToken = async (req: Request, res: Response): Promise<void> => {
    const refreshToken = req.cookies?.refreshToken;

    if (!refreshToken) {
        sendJsonResponse(res, {
            type: HttpError.INTERNAL_SERVER_ERROR,
            description: ErrorMessage.NOT_PROVIDED_TOKEN
        });
        return;
    }

    try {
        const {email, password, userType, status} = jwt.verify(refreshToken, REFRESH_TOKEN_SECRET) as UserEssentialData;
        const newAccessToken: string = generateNewAccessToken({email, password, userType, status});

        res.cookie('accessToken', newAccessToken, cookieOptions)
            .cookie('refreshToken', refreshToken, cookieOptions);

        sendJsonResponse(res, {
            type: HttpSuccess.CREATED,
            description: SuccessMessages.TOKEN_REFRESH
        });
    } catch (e) {
        sendJsonResponse(res, {...Ai16Exception.getError(e)});
    }
}