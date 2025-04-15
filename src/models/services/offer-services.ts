import { JobOfferCardsData } from "../entities/organization";
import * as OrganizationRepository from "../repositories/offer-repository"
import { FilterGroupRequest } from "../../helpers/types/filters";

export const getAllOffers = async (): Promise<JobOfferCardsData[]> => {
    return await OrganizationRepository.getAllOffers();
}

export const getAllOffersWithFilters = async (filters: FilterGroupRequest): Promise<(JobOfferCardsData)[]> => {
    if (!filters || Object.keys(filters).length === 0)
        return await getAllOffers();
    return await OrganizationRepository.getAllOffersWithFilters(filters);
}