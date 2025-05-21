import {Request, Response} from "express";
import * as JoinOrganizationRequestService from "../models/services/join-organization-request-service";
import {AuthenticateTokenRequest} from "../middlewares/types/authentificate-token-request";
import {HttpError, HttpSuccess} from "../helpers/types/http-response/http-status";
import {ErrorMessage, SuccessMessages} from "../helpers/types/http-response/error-message";
import {sendJsonResponse} from "../helpers/send-json-response";
import {Ai16Exception} from "../helpers/types/http-response/ai16-Exception";

export const createJoinOrganizationRequest = async (req: AuthenticateTokenRequest, res: Response): Promise<void> => {
    if(!req.user) {
        sendJsonResponse(res, {
            type: HttpError.NOT_FOUND,
            description: ErrorMessage.USER_NOT_FOUND
        });

        return;
    }

    const {idPerson, email} = req.user;

    if (!idPerson || !email) {
        sendJsonResponse(res, {
            type: HttpError.NOT_FOUND,
            description: ErrorMessage.USER_NOT_FOUND
        });

        return;
    }

    try {
        await JoinOrganizationRequestService.createJoinOrganizationRequest(idPerson, email, req.body.siren);

        sendJsonResponse(res, {
            type: HttpSuccess.CREATED,
            description: SuccessMessages.ORGANISATION_CREATED
        });
    } catch (e) {
        sendJsonResponse(res, {...Ai16Exception.getError(e)});
    }
}

export const acceptJoinOrganizationRequest = async (req: Request, res: Response): Promise<void> => {
    const idRequest = parseInt(req.params.id);
    
    try {
        await JoinOrganizationRequestService.acceptJoinOrganizationRequest(idRequest);
        
        sendJsonResponse(res, {
            type: HttpSuccess.NO_CONTENT,
            description: SuccessMessages.ORGANISATION_CREATED,
            contents: {},
        });
    } catch (e) {
        sendJsonResponse(res, {...Ai16Exception.getError(e)});
    }
}

export const rejectJoinOrganizationRequest = async (req: Request, res: Response): Promise<void> => {
    const idRequest = parseInt(req.params.id);
    
    try {
        await JoinOrganizationRequestService.refuseJoinOrganizationRequest(idRequest);
        
        sendJsonResponse(res, {
            type: HttpSuccess.NO_CONTENT,
            description: SuccessMessages.ORGANISATION_REJECTED,
            contents: {},
        });
    } catch (e) {
        sendJsonResponse(res, {...Ai16Exception.getError(e)});
    }
}