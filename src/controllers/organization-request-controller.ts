import { Request, Response } from "express";
import * as OrganizationRequestService from "../models/services/organization-request-service";

export const createOrganizationRequest = async (req: Request, res: Response): Promise<void> => {
    const { name, siren, headquarters, typeOrganization } = req.body;
    

    try {
        await OrganizationRequestService.createOrganizationRequest(1, name, siren, headquarters, typeOrganization);

        res.status(200).json();
    } catch (e) {
        res.status(400).json();
    }
}

export const getOrganizationRequestById = async (req: Request, res: Response): Promise<void> => {
    
}
