import { Request, Response } from "express";
import { sendResponse } from "../helpers/send-response";
import { FilterGroupRequest } from "../helpers/types/filters";
import { Ai16Exception } from "../helpers/types/http-response/ai16-Exception";
import { JobOfferCardsData, JobOfferDetails } from "../models/entities/organization";
import { getAllOffersWithFilters, getJobOfferDetails } from "../models/services/offer-services";

export const filterOffers = async (req: Request, res: Response): Promise<void> => {
    const filterOptions: FilterGroupRequest = req?.body;

    try {
        const organizationOffers: JobOfferCardsData[] = await getAllOffersWithFilters(filterOptions);

        res.render('partials/offer-card-list', {layout: false, organizationOffers});
    } catch (e) {
        sendResponse(res, {...Ai16Exception.getError(e)});
    }
}

export const detailsOffer = async (req: Request, res: Response): Promise<void> => {
    const jobId = parseInt(req.params.id);
    
    try {
        const offerDetails: JobOfferDetails = await getJobOfferDetails(jobId);
        res.render('partials/card-container', {
            layout: false, 
            ...offerDetails
        });
    } catch (e) {
        sendResponse(res, {...Ai16Exception.getError(e)});
    }
}