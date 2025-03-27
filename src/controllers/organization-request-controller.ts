import {Request, Response} from "express";
import * as OrganizationRequestService from "../models/services/organization-request-service";
import {AuthenticateTokenRequest} from "../middlewares/types/authentificate-token-request";
import {HttpError, HttpSuccess} from "../middlewares/types/http-status";
import {ApplicationError} from "../middlewares/types/application-error";

export const createOrganizationRequest = async (req: AuthenticateTokenRequest, res: Response): Promise<void> => {
    const idRecruiter = req.user?.idPerson;

    if (!idRecruiter) {
        throw new Error('Cannot get userId');
    }

    try {
        await OrganizationRequestService.createOrganizationRequest(idRecruiter, req.body);

        res.status(HttpSuccess.FOUND).json();
    } catch (e) {
        res.status(HttpError.INTERNAL_SERVER_ERROR).json();
    }
}

export const getOrganizationRequestById = async (req: Request, res: Response): Promise<void> => {
    const idRequest = parseInt(req.params.id);
    const response = await OrganizationRequestService.getOrganizationRequestById(idRequest); // kilash

    res.status(HttpSuccess.FOUND).json(response);
}
