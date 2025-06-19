import archiver from 'archiver';
import { Request, Response } from 'express';
import fs from 'fs';
import path from 'path';
import { renderPartialResponse, sendJsonResponse } from '../helpers/send-json-response';
import { Ai16Exception } from '../helpers/types/http-response/ai16-Exception';
import { ErrorMessage, SuccessMessages } from '../helpers/types/http-response/error-message';
import { HttpError, HttpSuccess } from '../helpers/types/http-response/http-status';
import { AuthenticateTokenRequest } from '../middlewares/types/authentificate-token-request';
import * as JobApplicationService from '../models/services/job-application-service';
import { PaginateResponse } from "../middlewares/types/PaginateResponse";
import { OfferCard } from "../helpers/types/card";
import { buildMyJobApplicationCard } from "../helpers/card-builder";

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
        sendJsonResponse(res, {...Ai16Exception.getError(e)});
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

        const archive = archiver('zip', {zlib: {level: 9}});
        archive.on('error', err => {
            res.status(500).send({error: err.message});
        });
        archive.pipe(res);

        documentsFullPaths.forEach(filePath => {
            if (fs.existsSync(filePath)) {
                archive.file(filePath, {name: path.basename(filePath)});
            } else {
                console.warn(`Fichier introuvable : ${filePath}`);
            }
        });


        archive.finalize();

    } catch (e) {
        sendJsonResponse(res, {...Ai16Exception.getError(e)});
    }
}

export const downloadCandidateApplication = async (req: AuthenticateTokenRequest, res: Response): Promise<void> => {
    const cardId: number = parseInt(req.params.idOffer);
    const idPerson: number = parseInt(req.params.idPerson);

    try {
        const documentsFullPaths = await JobApplicationService.downloadJobApplication(idPerson, cardId);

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

export const filterUserApplication = async (req: Request, res: Response): Promise<void> => {
    const {content, pagination}: PaginateResponse<OfferCard> = res.locals?.paginatedData;
    renderPartialResponse(res, 'card-list', {
        cards: buildMyJobApplicationCard(content),
        pagination
    });
}

export const deleteMyApplication = async (req: AuthenticateTokenRequest, res: Response): Promise<void> => {
    const cardId: number = parseInt(req.params.id);

    if (!req.user || !req.user.idPerson) {
        return;
    }
    let userId = req.user.idPerson;

    if (!userId || isNaN(cardId)) {
        sendJsonResponse(res, {
            type: HttpError.BAD_REQUEST,
            description: ErrorMessage.NOT_VALID_DATA,
        });
        return;
    }

    try {
        await JobApplicationService.deleteMyApplication(userId, cardId);

        sendJsonResponse(res, {
            type: HttpSuccess.OK,
            description: SuccessMessages.JOB_APPLICATION_DELETED,
            contents: {},
        });
    } catch (error) {
        sendJsonResponse(res, {...Ai16Exception.getError(error)});
    }
}
