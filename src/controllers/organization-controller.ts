import { Request, Response } from "express";
import { getAllOrganizationOffersWithFilters } from "../models/services/organization-services";
import { sendResponse } from "../helpers/send-response";
import { HttpError } from "../helpers/types/http-status";
import { ErrorMessages, getErrorMessage } from "../helpers/types/error-messages";
import { FilterGroupRequest } from "../helpers/types/filters";
import { JobOfferCardsData } from "../models/entities/organization";

export const filterOffers = async (req: Request, res: Response): Promise<void> => {
    const filterOptions: FilterGroupRequest = req?.body;

    try {
        const organizationOffers: JobOfferCardsData[] = await getAllOrganizationOffersWithFilters(filterOptions);

        res.render('partials/offer-card-list', {layout: false, organizationOffers})
    } catch (e) {
        sendResponse(res, {
            type: HttpError.INTERNAL_SERVER_ERROR,
            description: ErrorMessages.OFFERS_ERROR,
            errors: getErrorMessage(e),
        });
    }
}