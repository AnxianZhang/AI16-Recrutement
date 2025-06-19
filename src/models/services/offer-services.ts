import { Currency, EmploymentStatus, JobOfferDetails, Period, RequiredDocument} from "../entities/organization";
import * as OrganizationRepository from "../repositories/offer-repository"
import {Ai16Exception} from "../../helpers/types/http-response/ai16-Exception";
import {HttpError} from "../../helpers/types/http-response/http-status";
import {ErrorMessage} from "../../helpers/types/http-response/error-message";
import {OfferStatus} from "../../helpers/types/card";

export const getJobOfferDetails = async (offerId: number): Promise<JobOfferDetails> => {
    const OfferDetails = await OrganizationRepository.getOfferDetailsById(offerId);
    if (!OfferDetails) {
        throw new Ai16Exception({
            type: HttpError.NOT_FOUND,
            description: ErrorMessage.OFFERS_NOT_FOUND,
        });
    }
    return OfferDetails;
}

export const getAllOffersConstants = () => {
    return {
        employmentStatus: Object.values(EmploymentStatus),
        documents: Object.values(RequiredDocument),
        periods: Object.values(Period),
        currency: Object.values(Currency),
        status: Object.values(OfferStatus),
    }
}

export const getRequiredDocuments = async (jobId: number): Promise<RequiredDocument[]> => {
    const requiredDocuments = await OrganizationRepository.getJobRequiredDocumentById(jobId);
    if(requiredDocuments.length === 0) {
        throw new Ai16Exception({
            type: HttpError.NOT_FOUND,
            description: 'No documents does not exist'
        });
    }

    return requiredDocuments;
}

export const zipJobApplicationFiles = async (jobId: number): Promise<any> => {
    const requiredDocuments = await getRequiredDocuments(jobId);
    requiredDocuments[0]
}