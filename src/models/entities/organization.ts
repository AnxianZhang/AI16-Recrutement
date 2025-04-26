export interface OrganizationRequest {
    idRequest?: number,
    idRecruiter: number,
    name: string,
    siren: string,
    headquarters: string,
    typeOrganization: string,
}

export interface JobOfferCardsData {
    jobId: number,
    jobTitle: string,
    publishedSince: number
    organizationName: string,
    organizationLocation: string,
}

export interface JobOfferDetails {
    jobId: number,
    siren: string,
    organizationName: string,
    headquarters: string,
    jobName: string,
    jobType: string,
    employmentStatus: string,
    idManager: '',
    workSchedule: string,
    jobDescription: string,
    missions: string,
    salaryRange: number,
    salaryPerPeriod: string,
    salaryUnit: string,
}