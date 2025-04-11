import { Request, Response } from "express";
import { getAllOrganizationOffersWithFilters } from "../models/services/organization-services";
import { sendResponse } from "../helpers/send-response";
import { HttpError, HttpSuccess } from "../helpers/types/http-status";
import { ErrorMessages, getErrorMessage, SuccessMessages } from "../helpers/types/error-messages";
import { Filter } from "../helpers/types/filters";

export const filterOffers = async (req: Request, res: Response): Promise<void> => {
    const filterOptions: { name: Filter } = req.body;

    try {
        getAllOrganizationOffersWithFilters(filterOptions);

        sendResponse(res, {
            type: HttpSuccess.FOUND,
            description: SuccessMessages.OFFERS_FILTERED,
        });
    } catch (e) {
        sendResponse(res, {
            type: HttpError.INTERNAL_SERVER_ERROR,
            description: ErrorMessages.OFFERS_ERROR,
            errors: getErrorMessage(e),
        });
    }
}