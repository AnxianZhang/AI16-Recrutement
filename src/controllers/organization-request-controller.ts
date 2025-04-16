import {Request, Response} from "express";
import * as OrganizationRequestService from "../models/services/organization-request-service";
import {AuthenticateTokenRequest} from "../middlewares/types/authentificate-token-request";
import {HttpError, HttpSuccess} from "../helpers/types/http-response/http-status";
import {ErrorMessages, getErrorMessage, SuccessMessages} from "../helpers/types/http-response/error-messages";
import {sendResponse} from "../helpers/send-response";

export const createOrganizationRequest = async (req: AuthenticateTokenRequest, res: Response): Promise<void> => {
    const idRecruiter = req.user?.idPerson;
    const email = req.user?.email;

    if (!idRecruiter || !email) {
        sendResponse(res, {
            type: HttpError.NOT_FOUND,
            description: ErrorMessages.NO_ORGANISATION_FOUND
        });
        return
    }

    try {
        await OrganizationRequestService.createOrganizationRequest(idRecruiter, email, req.body);

        sendResponse(res, {
            type: HttpSuccess.CREATED,
            description: SuccessMessages.ORGANISATION_CREATED
        });
    } catch (e) {
        sendResponse(res, {
            type: HttpError.INTERNAL_SERVER_ERROR,
            description: SuccessMessages.ORGANISATION_CREATED,
            errors: getErrorMessage(e),
        });
    }
}

export const getOrganizationRequestById = async (req: Request, res: Response): Promise<void> => {
    const idRequest = parseInt(req.params.id);
    const response = await OrganizationRequestService.getOrganizationRequestById(idRequest);

    sendResponse(res, {
        type: HttpSuccess.FOUND,
        description: SuccessMessages.ORGANISATION_CREATED,
        contents: response,
    });
}
