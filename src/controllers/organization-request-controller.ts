import {Request, Response} from "express";
import * as OrganizationRequestService from "../models/services/organization-request-service";
import {AuthenticateTokenRequest} from "../middlewares/types/authentificate-token-request";
import {ErrorResponse, SuccessResponse} from "../middlewares/types/response-status";

export const createOrganizationRequest = async (req: AuthenticateTokenRequest, res: Response): Promise<void> => {
    const idRecruiter = req.user?.idPerson;

    if (!idRecruiter) {
        throw new Error('Cannot get userId');
    }

    try {
        await OrganizationRequestService.createOrganizationRequest(idRecruiter, req.body);

        res.status(SuccessResponse.FOUND).json();
    } catch (e) {
        res.status(ErrorResponse.INTERNAL_SERVER_ERROR).json();
    }
}

export const getOrganizationRequestById = async (req: Request, res: Response): Promise<void> => {
    const idRequest = parseInt(req.params.id);
    const response = await OrganizationRequestService.getOrganizationRequestById(idRequest);

    res.status(SuccessResponse.FOUND).json(response);
}
