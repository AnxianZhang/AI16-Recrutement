import { Request, Response } from "express";
import {renderPartialResponse, sendJsonResponse } from "../helpers/send-json-response";
import { PaginateResponse } from "../middlewares/types/PaginateResponse";
import { OfferCard } from "../helpers/types/card";
import {buildOfferCard} from "../helpers/card-builder";
import { JobOfferDetails } from "../models/entities/organization";
import { getJobOfferDetails, getRequiredDocuments } from "../models/services/offer-services";
import { Ai16Exception } from "../helpers/types/http-response/ai16-Exception";
import { getJobRequiredDocumentById } from "../models/repositories/offer-repository";
import { downloadJobApplication } from "../models/services/job-application-service";
import { AuthenticateTokenRequest } from "../middlewares/types/authentificate-token-request";

export const filterOffers = async (req: Request, res: Response): Promise<void> => {
    const {content, pagination}: PaginateResponse<OfferCard> = res.locals?.paginatedData;
    renderPartialResponse(res, 'card-list', {
        cards: buildOfferCard(content),
        pagination
    });
}

export const detailsOffer = async (req: Request, res: Response): Promise<void> => {
    const cardId: number = parseInt(req.params.id);

    try {
        const offerDetails: JobOfferDetails = await getJobOfferDetails(cardId);
        renderPartialResponse(res, 'card-details-container', {...offerDetails})
    } catch (e) {
        sendJsonResponse(res, {...Ai16Exception.getError(e)});
    }
}

export const detailsMyApplication = async (req: Request, res: Response): Promise<void> => {
    const cardId: number = parseInt(req.params.id);

    try {
        const offerDetails: JobOfferDetails = await getJobOfferDetails(cardId);
        const offerDocuments = await getRequiredDocuments(cardId);
        renderPartialResponse(res, 'card-details-container', {...offerDetails,
            additionnalInfo: true,
            title: "Ma candidature",
            additionnalDetail: offerDocuments
        })
    } catch (e) {
        sendJsonResponse(res, {...Ai16Exception.getError(e)});
    }
}

export const requiredDocumentsOffer = async (req: Request, res: Response): Promise<void> => {
    const cardId: number = parseInt(req.params.id);

    try {
        const offerDetails: JobOfferDetails = await getJobOfferDetails(cardId);
        renderPartialResponse(res, 'create-application-modal', { requiredDocuments: offerDetails.requiredDocuments })
    } catch (e) {
        sendJsonResponse(res, {...Ai16Exception.getError(e)});
    }
}