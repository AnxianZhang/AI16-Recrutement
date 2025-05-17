import { Request, Response } from "express";
import { buildOfferCard } from "../helpers/card-builder";
import { renderPartialResponse, sendJsonResponse } from "../helpers/send-json-response";
import { OfferCard } from "../helpers/types/card";
import { Ai16Exception } from "../helpers/types/http-response/ai16-Exception";
import { PaginateResponse } from "../middlewares/types/PaginateResponse";
import { JobOfferDetails } from "../models/entities/organization";
import { getJobOfferDetails } from "../models/services/offer-services";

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

export const requiredDocumentsOffer = async (req: Request, res: Response): Promise<void> => {
    const cardId: number = parseInt(req.params.id);

    try {
        const offerDetails: JobOfferDetails = await getJobOfferDetails(cardId);
        renderPartialResponse(res, 'create-application-modal', { documentsRequired: offerDetails.documentsRequired })
    } catch (e) {
        sendJsonResponse(res, {...Ai16Exception.getError(e)});
    }
}
