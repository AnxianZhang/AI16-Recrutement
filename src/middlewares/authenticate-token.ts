import {NextFunction, Response} from "express";
import jwt from "jsonwebtoken";

import {ACCESS_TOKEN_SECRET} from "../configs/env-constants";
import {AuthenticateTokenRequest} from "./models/authentificate-token-request";
import {User} from "../models/entities/user";

export const authenticateToken = (req: AuthenticateTokenRequest, res: Response, next: NextFunction): void => {
    const authHeader = req.headers['authorization'];
    // get token from : "Bearer <token>"
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) {
        res.status(403).json("no token was found");
        return;
    }

    try {

        req.user = jwt.verify(token, ACCESS_TOKEN_SECRET) as User;
        next();
    } catch (e) {
        console.log(e);
        res.status(403).json({message: 'Invalid Token or expired token'});
    }
    return;
}
