import { Request, Response } from 'express';
import * as UserService from '../models/services/user-service';

export const register = async (req: Request, res: Response): Promise<void> => {
    const { email, password, firstName, lastName, phoneNumber } = req.body;
    try {
        await UserService.register(email, password, firstName, lastName, phoneNumber);
        res.status(200).json();
    } catch(e) {
        res.status(400).json();
    }
}

export const login = async (req: Request, res: Response): Promise<void> => {
    const {email, password } = req.body;
    try {
        await UserService.login(email, password);
        res.status(200).json();
    } catch(e) {
        res.status(400).json();
    }
}