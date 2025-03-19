import {Request, Response} from "express";

export const authentication = (res: Request, req: Response): void => {
    req.render('authentication', {
        title: 'this is the CONNECTIOOOOOOON page',
    });
}

export const registration = (res: Request, req: Response): void => {
    req.render('registration', {
        title: 'register yourself in the app OwO',
    });
}