import { JobOfferCardsData } from "../entities/organization";
import * as OrganizationRepository from "../repositories/organization-repository"
import { FilterGroupRequest } from "../../helpers/types/filters";

export const getAllOrganizationOffers = async (): Promise<JobOfferCardsData[]> => {
    return await OrganizationRepository.getAllOrganizationOffers();
}

export const getAllOrganizationOffersWithFilters = async (filters: FilterGroupRequest): Promise<(JobOfferCardsData)[]> => {
    if (!filters || Object.keys(filters).length === 0)
        return await getAllOrganizationOffers();
    return await OrganizationRepository.getAllOrganizationOffersWithFilters(filters);
}