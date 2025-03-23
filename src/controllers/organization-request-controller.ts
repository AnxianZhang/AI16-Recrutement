import { Request, Response } from "express";
import * as OrganizationRequestService from "../models/services/organization-request-service";
import { AuthenticateTokenRequest } from "../middlewares/types/authentificate-token-request";

export const createOrganizationRequest = async (req: AuthenticateTokenRequest, res: Response): Promise<void> => {
    const { name, siren, headquarters, typeOrganization } = req.body;
    const idRecruiter = req.user?.idPerson;

    if(!idRecruiter) { throw new Error('Cannot get userId'); }

    try {
        await OrganizationRequestService.createOrganizationRequest(idRecruiter, name, siren, headquarters, typeOrganization);

        res.status(200).json();
    } catch (e) {
        res.status(400).json();
    }
}

export const getOrganizationRequestById = async (req: Request, res: Response): Promise<void> => {
    const idRequest = parseInt(req.params.id);

    try {
        const response = await OrganizationRequestService.getOrganizationRequestById(idRequest);
        res.status(200).json(response);
    } catch (e) {
        res.status(400).json();
    }
}
