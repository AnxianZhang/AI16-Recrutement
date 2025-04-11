import { FormRequest } from "../../controllers/types/form-request";
import { Filter } from "../../helpers/types/filters";
import { JobOfferCardsData } from "../entities/organization";
import * as OrganizationRepository from "../repositories/organization-repository"

export const getAllOrganizationOffers = async (): Promise<JobOfferCardsData[]> => {
    return await OrganizationRepository.getAllOrganizationOffers();
}

export const getAllOrganizationOffersWithFilters = async (filters: { name: Filter }): Promise<(JobOfferCardsData)[]> => {
    if (!filters)
        throw Error('Filters are null')

    return await OrganizationRepository.getAllOrganizationOffersWithFilters(filters);
}