import { Request, Response } from 'express';
import * as UserService from '../models/services/user-service';

export const register = async (req: Request, res: Response): Promise<void> => {
    await UserService.register("", "", "", "");
    res.status(200).json();
}