import { NextFunction, Response } from "express";
import { AuthenticateTokenRequest } from "../../middlewares/types/authentificate-token-request";
import { UserType } from "../entities/user";

export const checkUserIsRecruiterOrAdmin = (req: AuthenticateTokenRequest, res: Response, next: NextFunction): void => {
    if(!req.user || (req.user.userType !== UserType.recruiter && req.user.userType !== UserType.administrator)) {
        res.status(400).json({
            status: 'error',
            code: 400,
            message: 'User is not a recruiter',
        });

        return;
    }

    next();
};

export const checkUserIsAdmin = (req: AuthenticateTokenRequest, res: Response, next: NextFunction): void => {
    if(!req.user || req.user.userType !== UserType.administrator) {
        res.status(400).json({
            status: 'error',
            code: 400,
            message: 'User is not an administrator',
        });

        return;
    }

    next();
}