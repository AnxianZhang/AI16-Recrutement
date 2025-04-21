import {Response} from 'express';
import {AuthenticateTokenRequest} from "../middlewares/types/authentificate-token-request";
import {HttpSuccess} from "../helpers/types/http-response/http-status";
import {sendJsonResponse} from "../helpers/send-json-response";
import {SuccessMessages} from "../helpers/types/http-response/error-message";



export const data = async (req: AuthenticateTokenRequest, res: Response): Promise<void> => {
    sendJsonResponse(res, {
        type: HttpSuccess.FOUND,
        description: SuccessMessages.ORGANISATION_CREATED,
        contents: req.user,
    });
}