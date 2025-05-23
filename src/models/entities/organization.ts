export interface OrganizationRequest {
    idRequest?: number,
    idRecruiter: number,
    name: string,
    siren: string,
    headquarters: string,
    typeOrganization: string,
    status: OrganizationRequestStatus,
}

export enum OrganizationRequestStatus {
    ACCEPTED = 'ACCEPTED',
    REJECTED = 'REJECTED',
    PENDING = 'PENDING'
}

export interface Organization {
    siren: string;
    name: string;
    headquarters: string;
    typeOrganization: string;
};

export interface JobOfferDetails {
    jobId: number,
    offerNum: number,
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
    requiredDocuments: RequiredDocument[],
}

export enum RequiredDocument {
    'CV', 'Lettre de motivation', 'Carte d\'identité'
}

export interface Attachment {
    attachedFilePath: string,
    offerNum: number,
    idPerson: number,
}