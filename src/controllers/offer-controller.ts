import { Request, Response } from "express";
import { renderPartialResponse } from "../helpers/send-json-response";
import { JobOfferCardsData } from "../models/entities/offer";
import { PaginateResponse } from "../middlewares/types/PaginateResponse";

export const filterOffers = async (req: Request, res: Response): Promise<void> => {
    const {content, pagination}: PaginateResponse<JobOfferCardsData> = res.locals?.paginatedData;
    renderPartialResponse(res, 'offer-card-list', {
        organizationOffers: content,
        pagination
    });
}