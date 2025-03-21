import { Request, Response } from "express";
import * as UserService from "../models/services/user-service";

export const createOrganizationRequest = async (req: Request, res: Response): Promise<void> => {
    const { name, siren, headquarters, typeOrganization } = req.body;
    try {
        await UserService.register(name, siren, headquarters, typeOrganization);

        res.status(200).json();
    } catch (e) {
        res.status(400).json();
    }
}

export const login = async (req: Request, res: Response): Promise<void> => {
    
}
