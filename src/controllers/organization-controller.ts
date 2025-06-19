import {Request, Response} from "express";
import {renderPartialResponse, sendJsonResponse} from "../helpers/send-json-response";
import {Ai16Exception} from "../helpers/types/http-response/ai16-Exception";
import {ErrorMessage, SuccessMessages} from "../helpers/types/http-response/error-message";
import {HttpError, HttpSuccess} from "../helpers/types/http-response/http-status";
import {AuthenticateTokenRequest} from "../middlewares/types/authentificate-token-request";
import * as OrganizationService from "../models/services/organization-service";
import {PaginateResponse} from "../middlewares/types/PaginateResponse";
import {OrganizationOfferCard} from "../helpers/types/card";
import {buildOrganizationOfferCard} from "../helpers/card-builder";
import {canRecruiterAccessToThisOffer} from "../models/repositories/offer-repository";

export const getOrganizationById = async (req: Request, res: Response): Promise<void> => {
    const siren = req.params.siren;

    try {
        const organization = await OrganizationService.getOrganizationBySiren(siren);

        sendJsonResponse(res, {
            type: HttpSuccess.FOUND,
            description: SuccessMessages.ORGANISATION_CREATED,
            contents: organization,
        });
    } catch (e) {
        sendJsonResponse(res, {...Ai16Exception.getError(e)});
    }
}

export const filterOrganizationSpecificOffers = async (req: Request, res: Response): Promise<void> => {
    const {content, pagination}: PaginateResponse<OrganizationOfferCard> = res.locals?.paginatedData;
    renderPartialResponse(res, 'card-list', {
        cards: buildOrganizationOfferCard(content),
        pagination
    });
}

export const getOrganizations = async (req: Request, res: Response): Promise<void> => {
    try {
        const organizations = await OrganizationService.getAllOrganizations();

        sendJsonResponse(res, {
            type: HttpSuccess.FOUND,
            description: SuccessMessages.ORGANISATION_CREATED,
            contents: organizations,
        });
    } catch (e) {
        sendJsonResponse(res, {...Ai16Exception.getError(e)});
    }
}

export const updateOrganizationById = async (req: AuthenticateTokenRequest, res: Response): Promise<void> => {
    const email = req.user?.email;
    const siren = req.params.siren;
    const {name, headquarters, typeOrganization} = req.body;

    if (!email) {
        sendJsonResponse(res, {
            type: HttpError.NOT_FOUND,
            description: ErrorMessage.USER_NOT_FOUND
        });

        return;
    }

    try {
        const updatedOrganization = await OrganizationService.updateOrganizationBySiren(email, siren, name, headquarters, typeOrganization);

        sendJsonResponse(res, {
            type: HttpSuccess.NO_CONTENT,
            description: SuccessMessages.ORGANISATION_CREATED,
            contents: updatedOrganization,
        });
    } catch (e) {
        sendJsonResponse(res, {...Ai16Exception.getError(e)});
    }
}

export const deleteOrganizationById = async (req: AuthenticateTokenRequest, res: Response): Promise<void> => {
    const email = req.user?.email;
    const siren = req.params.siren;

    if (!email) {
        sendJsonResponse(res, {
            type: HttpError.NOT_FOUND,
            description: ErrorMessage.USER_NOT_FOUND
        });

        return;
    }

    try {
        await OrganizationService.deleteOrganizationBySiren(email, siren);

        sendJsonResponse(res, {
            type: HttpSuccess.NO_CONTENT,
            description: SuccessMessages.ORGANISATION_CREATED,
            contents: {},
        });
    } catch (e) {
        sendJsonResponse(res, {...Ai16Exception.getError(e)});
    }
}

export const updateOffer = async (req: AuthenticateTokenRequest, res: Response): Promise<void> => {
    const parsedId: number = parseInt(req.body.cardId);
    delete req.body.cardId;

    try {
        // might throw exception
        if (!await canRecruiterAccessToThisOffer(parsedId, req.user?.email))
            sendJsonResponse(res, {
                type: HttpError.UNAUTHORISED,
                description: ErrorMessage.OFFERS_ACCESS,
            })

        // might throw exception
        await OrganizationService.updateOffer(parsedId, req.body);

        sendJsonResponse(res, {
            type: HttpSuccess.ACCEPTED,
            description: SuccessMessages.OFFER_UPDATED
        })
    } catch (e) {
        sendJsonResponse(res, {...Ai16Exception.getError(e)});
    }
};

export const deleteOffer = async (req: AuthenticateTokenRequest, res: Response): Promise<void> => {
    const parsedId = parseInt(req.params.id);

    try {
        // might throw exception
        if (!await canRecruiterAccessToThisOffer(parsedId, req.user?.email))
            sendJsonResponse(res, {
                type: HttpError.UNAUTHORISED,
                description: ErrorMessage.OFFERS_ACCESS,
            })

        // might throw exception
        await OrganizationService.deleteOffer(parsedId);
        sendJsonResponse(res, {
            type: HttpSuccess.ACCEPTED,
            description: SuccessMessages.OFFER_DELETED
        })
    } catch (e) {
        sendJsonResponse(res, {...Ai16Exception.getError(e)});
    }
};

export const createJobDescription = async (req: AuthenticateTokenRequest, res: Response): Promise<void> => {
    if (!req.user || !req.user.email) {
        sendJsonResponse(res, {
            type: HttpError.NOT_FOUND,
            description: ErrorMessage.USER_NOT_FOUND
        });
        return;
    }

    try {
        // might throw exception
        await OrganizationService.createJobDescription(req.body, req.user.email);

        sendJsonResponse(res, {
            type: HttpSuccess.CREATED,
            description: SuccessMessages.JOB_DESCRIPTION
        })
    } catch (e){
        sendJsonResponse(res, {...Ai16Exception.getError(e)});
    }
}

export const createOffer = async (req: AuthenticateTokenRequest, res: Response): Promise<void> => {
    if (!req.user || !req.user.email) {
        sendJsonResponse(res, {
            type: HttpError.NOT_FOUND,
            description: ErrorMessage.USER_NOT_FOUND
        });
        return;
    }

    try {
        // might throw exception
        await OrganizationService.createOffer(req.body, req.user.email);

        sendJsonResponse(res, {
            type: HttpSuccess.CREATED,
            description: SuccessMessages.OFFER_CREATE
        })
    } catch (e){
        sendJsonResponse(res, {...Ai16Exception.getError(e)});
    }
}

export const showApplicationOffer = async (req: AuthenticateTokenRequest, res: Response): Promise<void> => {
    const parsedId = parseInt(req.params.id);

    try {
        const users = await OrganizationService.getUsersAppliant(parsedId);        
        renderPartialResponse(res, 'application-card', {
            users
        })
    } catch (e) {
        sendJsonResponse(res, {...Ai16Exception.getError(e)});
    }
};