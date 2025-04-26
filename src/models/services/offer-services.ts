import { JobOfferCardsData, JobOfferDetails } from "../entities/organization";
import * as OrganizationRepository from "../repositories/offer-repository"
import { FilterGroupRequest } from "../../helpers/types/filters";
import { Ai16Exception } from "../../helpers/types/http-response/ai16-Exception";
import { HttpError } from "../../helpers/types/http-response/http-status";

export const getAllOffers = async (): Promise<JobOfferCardsData[]> => {
    return await OrganizationRepository.getAllOffers();
}

export const getAllOffersWithFilters = async (filters: FilterGroupRequest): Promise<(JobOfferCardsData)[]> => {
    if (!filters || Object.keys(filters).length === 0)
        return await getAllOffers();
    return await OrganizationRepository.getAllOffersWithFilters(filters);
}

export const getJobOfferDetails = async (jobId: number): Promise<JobOfferDetails> => {
    const jobDetails = await OrganizationRepository.getJobOfferDetailsById(jobId);
    if(jobDetails === undefined) { 
        throw new Ai16Exception({
            type: HttpError.NOT_FOUND,
            description: 'Job offer does not exist'
        });
    }
    return jobDetails;
}