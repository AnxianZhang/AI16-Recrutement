import * as OrganizationRepository from "../repositories/offer-repository"
import { FilterGroupMapper } from "../../helpers/types/filters";

export const getAllOffersWithFiltersQuery = (filters: FilterGroupMapper): { query: string; params: any[] } => {
    return OrganizationRepository.getAllOffersWithFiltersQuery(filters);
}