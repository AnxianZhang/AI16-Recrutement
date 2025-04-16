import {Response} from 'express';
import {AuthenticateTokenRequest} from "../middlewares/types/authentificate-token-request";
import {HttpSuccess} from "../helpers/types/http-response/http-status";
import {sendResponse} from "../helpers/send-response";
import {SuccessMessages} from "../helpers/types/http-response/error-messages";



export const data = async (req: AuthenticateTokenRequest, res: Response): Promise<void> => {
    sendResponse(res, {
        type: HttpSuccess.FOUND,
        description: SuccessMessages.ORGANISATION_CREATED,
        contents: req.user,
    });
}