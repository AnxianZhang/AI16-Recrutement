import { Request, Response } from "express";
import { renderPartialResponse } from "../helpers/send-json-response";
import { PaginateResponse } from "../middlewares/types/PaginateResponse";
import { OfferCard } from "../helpers/types/card";
import {buildOfferCard} from "../helpers/card-builder";

export const filterOffers = async (req: Request, res: Response): Promise<void> => {
    const {content, pagination}: PaginateResponse<OfferCard> = res.locals?.paginatedData;
    renderPartialResponse(res, 'card-list', {
        cards: buildOfferCard(content),
        pagination
    });
}