export interface OrganizationRequest {
    idRequest?: number,
    idRecruiter: number,
    name: string,
    siren: string,
    headquarters: string,
    typeOrganization: string,
}

export interface JobOfferCardsData {
    jobTitle: string,
    publishedSince: number
    organizationName: string,
    organizationLocation: string,
}