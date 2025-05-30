import archiver from 'archiver';
import { Response } from 'express';
import fs from 'fs';
import path from 'path';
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
            type: HttpSuccess.CREATED,
            description: SuccessMessages.JOB_APPLICATION_CREATED,
            contents: {},
        });
    } catch (e) {
        sendJsonResponse(res, { ...Ai16Exception.getError(e) });
    }
}

export const downloadMyApplication = async (req: AuthenticateTokenRequest, res: Response): Promise<void> => {
    const cardId: number = parseInt(req.params.idOffer);
    let userId: number;
    if (!req.user || !req.user.idPerson) {
        return;
    }
    userId = req.user.idPerson;

    try {
        const documentsFullPaths = await JobApplicationService.downloadJobApplication(userId, cardId);

        res.setHeader('Content-Type', 'application/zip');
        res.setHeader('Content-Disposition', 'attachment; filename=archive.zip');

        const archive = archiver('zip', { zlib: { level: 9 } });
        archive.on('error', err => {
            res.status(500).send({ error: err.message });
        });
        archive.pipe(res);

        documentsFullPaths.forEach(filePath => {
            if (fs.existsSync(filePath)) {
                archive.file(filePath, { name: path.basename(filePath) });
            } else {
                console.warn(`Fichier introuvable : ${filePath}`);
            }
        });


        archive.finalize();

    } catch (e) {
        sendJsonResponse(res, { ...Ai16Exception.getError(e) });
    }
}