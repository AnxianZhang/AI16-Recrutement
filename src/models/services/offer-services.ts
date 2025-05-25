import {JobOfferDetails} from "../entities/organization";
import * as OrganizationRepository from "../repositories/offer-repository"
import {Ai16Exception} from "../../helpers/types/http-response/ai16-Exception";
import {HttpError} from "../../helpers/types/http-response/http-status";
import {ErrorMessage} from "../../helpers/types/http-response/error-message";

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

export const updateOfferDetails = async (data: any): Promise<void> => {
    // this call might throw an exception
    await OrganizationRepository.updateJobOfferDetails(data);
};