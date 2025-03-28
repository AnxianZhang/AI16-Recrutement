import {Response} from 'express';
import {AuthenticateTokenRequest} from "../middlewares/types/authentificate-token-request";
import {HttpSuccess} from "../middlewares/types/http-status";
import {sendResponse} from "../helpers/send-response";
import {SuccessMessages} from "../middlewares/types/error-messages";



export const data = async (req: AuthenticateTokenRequest, res: Response): Promise<void> => {
    sendResponse(res, {
        type: HttpSuccess.FOUND,
        description: SuccessMessages.ORGANISATION_CREATED,
        contents: req.user,
    });
}