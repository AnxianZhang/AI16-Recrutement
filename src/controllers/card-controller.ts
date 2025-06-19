import { Request, Response } from "express";
import {renderPartialResponse, sendJsonResponse } from "../helpers/send-json-response";
import { PaginateResponse } from "../middlewares/types/PaginateResponse";
import { OfferCard } from "../helpers/types/card";
import {buildOfferCard} from "../helpers/card-builder";
import { JobOfferDetails } from "../models/entities/organization";
import {getAllOffersConstants, getJobOfferDetails, getRequiredDocuments} from "../models/services/offer-services";
import { Ai16Exception } from "../helpers/types/http-response/ai16-Exception";
import {AuthenticateTokenRequest} from "../middlewares/types/authentificate-token-request";
import {isCandidate, isRecruiter} from "../helpers/status-utils";
import {HttpSuccess} from "../helpers/types/http-response/http-status";
import {SuccessMessages} from "../helpers/types/http-response/error-message";
import * as UserService from "../models/services/user-service";

export const filterOffers = async (req: Request, res: Response): Promise<void> => {
    const {content, pagination}: PaginateResponse<OfferCard> = res.locals?.paginatedData;
    renderPartialResponse(res, 'card-list', {
        cards: buildOfferCard(content),
        pagination
    });
}

export const detailsOffer = async (req: AuthenticateTokenRequest, res: Response): Promise<void> => {
    const cardId: number = parseInt(req.params.id);

    try {
        const offerDetails: JobOfferDetails = await getJobOfferDetails(cardId);

        if (req.user) {
            if (isCandidate(req.user.userType))
                renderPartialResponse(res, 'offer-card-details-container', { cardId, ...offerDetails })

            if (isRecruiter(req.user.userType))
                renderPartialResponse(res, 'organization-offer-card-details-container', {...offerDetails})
        }

    } catch (e) {
        sendJsonResponse(res, {...Ai16Exception.getError(e)});
    }
}

export const detailsMyApplication = async (req: AuthenticateTokenRequest, res: Response): Promise<void> => {
    const cardId: number = parseInt(req.params.id);

    try {
        const offerDetails: JobOfferDetails = await getJobOfferDetails(cardId);
        const offerDocuments = await getRequiredDocuments(offerDetails.jobId);
        renderPartialResponse(res, 'offer-card-details-container', {...offerDetails,
            myApplicationPage: true,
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

export const getOffersConstants = (req: Request, res: Response) => {
    const offerConstants: {} = getAllOffersConstants();
    sendJsonResponse(res, {
        type: HttpSuccess.OK,
        description: SuccessMessages.OFFER_CONSTANT_OK,
        contents: offerConstants
    })
}

export const detailsUser = async (req: Request, res: Response): Promise<void> => {
    const cardId: number = parseInt(req.params.id);

    try {
        const user = await UserService.getUserById(cardId);
        const formattedDate = `${user.createdAt.getDate()}/${user.createdAt.getMonth()}/${user.createdAt.getFullYear()}`;
        renderPartialResponse(res, 'admin-offer-card-details-container', {
            ...user,
            createdAt: formattedDate,
        });
    } catch (e) {
        sendJsonResponse(res, {...Ai16Exception.getError(e)});
    }
}

