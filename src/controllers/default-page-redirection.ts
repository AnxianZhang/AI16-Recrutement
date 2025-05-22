import {Request, Response} from 'express';
import jwt from "jsonwebtoken";
import {ACCESS_TOKEN_SECRET} from "../configs/env-constants";
import {User} from "../models/entities/user";
import {sendJsonResponse} from "../helpers/send-json-response";
import {HttpSuccess} from "../helpers/types/http-response/http-status";
import {SuccessMessages} from "../helpers/types/http-response/error-message";
import {getUrlByRole} from "../helpers/url-by-role";

export const defaultPageRedirection = (req: Request, res: Response) => {
    let path: string = '/';

    if (req.cookies?.accessToken) {
        const currentUser: User = jwt.verify(req.cookies.accessToken, ACCESS_TOKEN_SECRET) as User
        path = getUrlByRole(currentUser.userType);
    }

    sendJsonResponse(res, {
        type: HttpSuccess.OK,
        description: SuccessMessages.LOGIN,
        contents: {
            url: path,
        }
    });
}