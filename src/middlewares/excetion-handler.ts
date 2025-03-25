import {NextFunction, Request, Response} from "express";
import {ApplicationError} from "./types/application-error";

export const exceptionHandler = (error: ApplicationError, req: Request, res: Response, next: NextFunction) => {
    res.status(error.getErrorStatus()).json({
        type: error.getErrorName(),
        message: error.getDescription(),
    })
}