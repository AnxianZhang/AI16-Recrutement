import { Response } from 'express';
import { sendJsonResponse } from '../helpers/send-json-response';
import { Ai16Exception } from '../helpers/types/http-response/ai16-Exception';
import { ErrorMessage, SuccessMessages } from '../helpers/types/http-response/error-message';
import { HttpError, HttpSuccess } from '../helpers/types/http-response/http-status';
import { AuthenticateTokenRequest } from '../middlewares/types/authentificate-token-request';
import * as JobApplicationService from '../models/services/job-application-service';

export const createJobApplication = async (req: AuthenticateTokenRequest, res: Response) => {
    const userId = req.user?.idPerson;
    const idOffer = parseInt(req.params.idOffer);
    const filePaths = (req.files as Express.Multer.File[]).map(file => file.path);
    if (!filePaths || !userId || !idOffer) {
        sendJsonResponse(res, {
            type: HttpError.NOT_FOUND,
            description: ErrorMessage.USER_NOT_FOUND
        });
        return;
    }

    try {
        await JobApplicationService.createJobApplication(userId, idOffer, filePaths);

        sendJsonResponse(res, {
            type: HttpSuccess.NO_CONTENT,
            description: SuccessMessages.JOB_APPLICATION_CREATED,
            contents: {},
        });
    } catch (e) {
        sendJsonResponse(res, { ...Ai16Exception.getError(e) });
    }
}