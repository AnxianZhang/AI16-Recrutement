import {UserEssentialData} from "../models/entities/user";
import jwt from "jsonwebtoken";
import {ACCESS_TOKEN_SECRET, REFRESH_TOKEN_SECRET} from "../configs/env-constants";
import {NextFunction, Request, Response} from "express";
import * as UserService from "../models/services/user-service";
import {ApplicationError} from "../middlewares/types/application-error";
import {HttpError} from "../middlewares/types/http-status";

const generateNewAccessToken = (user: UserEssentialData) => {
    return jwt.sign(user, ACCESS_TOKEN_SECRET, {expiresIn: '30s'});
}

export const register = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    const {email, password, firstName, lastName, phoneNumber} = req.body;
    next(new ApplicationError("test", HttpError.INTERNAL_SERVER_ERROR, "toto"));


    try {
        await UserService.register(email, password, firstName, lastName, phoneNumber);

        res.status(200).json();
    } catch (e) {
        res.status(400).json();
    }
}

export const login = async (req: Request, res: Response): Promise<void> => {
    const {email, password} = req.body;

    try {
        const {idPerson, userType} = await UserService.login(email, password);
        const user: UserEssentialData = {idPerson, email, password, userType};

        const accessToken: string = generateNewAccessToken(user);
        const refreshToken: string = jwt.sign(user, REFRESH_TOKEN_SECRET); // is manually handled

        res.status(200)
            .cookie('refreshAccessToken', refreshToken, {
                httpOnly: true,  // protect to XSS
                //secure: true,    // use HTTPS, and only accessible in HTTPS
                sameSite: "strict", // prevent from CSRF
                path: "/api/user/auth/refresh", // the cookie will be sent to this path
            })
            .json({accessToken: accessToken, refreshToken: refreshToken})
    } catch (e) {
        res.status(400).json(e);
    }
}

export const logout = async (req: Request, res: Response): Promise<void> => {
    try {
        const token = req.cookies?.refreshAccessToken;

        if (!token) {
            res.status(401).json({err: "No refresh token was found"});
            return;
        }

        // TODO: to be tested in front
        res.status(200)
            .clearCookie('refreshAccessToken')
            .json({msg: "successfully disconnected"})
    } catch (e) {
        res.status(400).json(e);
    }
}

export const refreshAccessToken = async (req: Request, res: Response): Promise<void> => {
    const token: string = req.cookies?.refreshAccessToken;

    if (!token) {
        res.status(401).json({err: "No refresh token was found"});
        return;
    }

    try {
        const {email, password, userType} = jwt.verify(token, REFRESH_TOKEN_SECRET) as UserEssentialData;
        const newAccessToken: string = generateNewAccessToken({email, password, userType});

        res.status(200).json({accessToken: newAccessToken});
    } catch (e) {
        console.error(e);
        res.status(500).json({err: "pb occurred when refreshing token"});
    }
}