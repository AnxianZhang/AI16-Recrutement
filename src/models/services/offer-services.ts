import { JobOfferDetails } from "../entities/organization";
import * as OrganizationRepository from "../repositories/offer-repository"
import { Ai16Exception } from "../../helpers/types/http-response/ai16-Exception";
import { HttpError } from "../../helpers/types/http-response/http-status";
import { FilterGroupMapper } from "../../helpers/types/filters";

export const getAllOffersWithFiltersQuery = (filters: FilterGroupMapper): { query: string; params: any[] } => {
    return OrganizationRepository.getAllOffersWithFiltersQuery(filters);
}

export const getJobOfferDetails = async (jobId: number): Promise<JobOfferDetails> => {
    const jobDetails = await OrganizationRepository.getJobOfferDetailsById(jobId);
    if(!jobDetails) {
        throw new Ai16Exception({
            type: HttpError.NOT_FOUND,
            description: 'Job offer does not exist'
        });
    }
    return jobDetails;
}