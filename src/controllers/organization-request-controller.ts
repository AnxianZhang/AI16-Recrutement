import {Request, Response} from "express";
import * as OrganizationRequestService from "../models/services/organization-request-service";
import {AuthenticateTokenRequest} from "../middlewares/types/authentificate-token-request";
import {HttpError, HttpSuccess} from "../helpers/types/http-response/http-status";
import {ErrorMessage, SuccessMessages} from "../helpers/types/http-response/error-message";
import {sendJsonResponse} from "../helpers/send-json-response";
import {Ai16Exception} from "../helpers/types/http-response/ai16-Exception";

export const createOrganizationRequest = async (req: AuthenticateTokenRequest, res: Response): Promise<void> => {
    const idRecruiter = req.user?.idPerson;
    const email = req.user?.email;

    if (!idRecruiter || !email) {
        sendJsonResponse(res, {
            type: HttpError.NOT_FOUND,
            description: ErrorMessage.NO_ORGANISATION_FOUND
        });

        return;
    }

    try {
        await OrganizationRequestService.createOrganizationRequest(idRecruiter, email, req.body);

        sendJsonResponse(res, {
            type: HttpSuccess.CREATED,
            description: SuccessMessages.ORGANISATION_CREATED
        });
    } catch (e) {
        sendJsonResponse(res, {...Ai16Exception.getError(e)});
    }
}

export const getOrganizationRequestById = async (req: Request, res: Response): Promise<void> => {
    const idRequest = parseInt(req.params.id);
    
    try {
        const response = await OrganizationRequestService.getOrganizationRequestById(idRequest);
        
        sendJsonResponse(res, {
            type: HttpSuccess.FOUND,
            description: SuccessMessages.ORGANISATION_CREATED,
            contents: response,
        });
    } catch (e) {
        sendJsonResponse(res, {...Ai16Exception.getError(e)});
    }
}

export const acceptOrganizationRequest = async (req: Request, res: Response): Promise<void> => {
    const idRequest = parseInt(req.params.id);
    
    try {
        await OrganizationRequestService.acceptOrganizationRequest(idRequest);
        
        sendJsonResponse(res, {
            type: HttpSuccess.NO_CONTENT,
            description: SuccessMessages.ORGANISATION_CREATED,
            contents: {},
        });
    } catch (e) {
        sendJsonResponse(res, {...Ai16Exception.getError(e)});
    }
}

export const rejectOrganizationRequest = async (req: Request, res: Response): Promise<void> => {
    const idRequest = parseInt(req.params.id);
    
    try {
        await OrganizationRequestService.refuseOrganizationRequest(idRequest);
        
        sendJsonResponse(res, {
            type: HttpSuccess.NO_CONTENT,
            description: SuccessMessages.ORGANISATION_REJECTED,
            contents: {},
        });
    } catch (e) {
        sendJsonResponse(res, {...Ai16Exception.getError(e)});
    }
}