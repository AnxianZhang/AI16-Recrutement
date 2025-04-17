import { Request, Response } from "express";
import { getAllOffersWithFilters } from "../models/services/offer-services";
import { sendResponse } from "../helpers/send-response";
import { FilterGroupRequest } from "../helpers/types/filters";
import { JobOfferCardsData } from "../models/entities/organization";
import {Ai16Exception} from "../helpers/types/http-response/ai16-Exception";

export const filterOffers = async (req: Request, res: Response): Promise<void> => {
    const filterOptions: FilterGroupRequest = req?.body;

    try {
        const organizationOffers: JobOfferCardsData[] = await getAllOffersWithFilters(filterOptions);

        res.render('partials/offer-card-list', {layout: false, organizationOffers});
    } catch (e) {
        sendResponse(res, {...Ai16Exception.getError(e)});
    }
}