import { Request, Response } from "express";
import { sendResponse } from "../helpers/send-response";
import { Ai16Exception } from "../helpers/types/http-response/ai16-Exception";
import { ErrorMessages, SuccessMessages } from "../helpers/types/http-response/error-messages";
import { HttpError, HttpSuccess } from "../helpers/types/http-response/http-status";
import * as OrganizationService from "../models/services/organization-service";
import { AuthenticateTokenRequest } from "../middlewares/types/authentificate-token-request";

export const getOrganizationById = async (req: Request, res: Response): Promise<void> => {
    const siren = req.params.siren;

    try {
        const organization = await OrganizationService.getOrganizationBySiren(siren);

        sendResponse(res, {
            type: HttpSuccess.FOUND,
            description: SuccessMessages.ORGANISATION_CREATED,
            contents: organization,
        });
    } catch (e) {
        sendResponse(res, { ...Ai16Exception.getError(e) });
    }
}

export const getOrganizations = async (req: Request, res: Response): Promise<void> => {
    try {
        const organizations = await OrganizationService.getAllOrganizations();

        sendResponse(res, {
            type: HttpSuccess.FOUND,
            description: SuccessMessages.ORGANISATION_CREATED,
            contents: organizations,
        });
    } catch (e) {
        sendResponse(res, { ...Ai16Exception.getError(e) });
    }
}

export const updateOrganizationById = async (req: AuthenticateTokenRequest, res: Response): Promise<void> => {
    const email = req.user?.email;
    const siren = req.params.siren;
    const { name, headquarters, typeOrganization } = req.body;

    if (!email) {
        sendResponse(res, {
            type: HttpError.NOT_FOUND,
            description: ErrorMessages.USER_NOT_FOUND
        });

        return;
    }

    try {
        const updatedOrganization = await OrganizationService.updateOrganizationBySiren(email, siren, name, headquarters, typeOrganization);

        sendResponse(res, {
            type: HttpSuccess.NO_CONTENT,
            description: SuccessMessages.ORGANISATION_CREATED,
            contents: updatedOrganization,
        });
    } catch (e) {
        sendResponse(res, { ...Ai16Exception.getError(e) });
    }
}

export const deleteOrganizationById = async (req: AuthenticateTokenRequest, res: Response): Promise<void> => {
    const email = req.user?.email;
    const siren = req.params.siren;

    if (!email) {
        sendResponse(res, {
            type: HttpError.NOT_FOUND,
            description: ErrorMessages.USER_NOT_FOUND
        });

        return;
    }
    
    try {
        await OrganizationService.deleteOrganizationBySiren(email, siren);

        sendResponse(res, {
            type: HttpSuccess.NO_CONTENT,
            description: SuccessMessages.ORGANISATION_CREATED,
            contents: {},
        });
    } catch (e) {
        sendResponse(res, { ...Ai16Exception.getError(e) });
    }
}