import {OfferStatus} from "../../helpers/types/card";

export interface OrganizationRequest {
    idRequest?: number,
    idRecruiter: number,
    name: string,
    siren: string,
    headquarters: string,
    typeOrganization: string,
    status: OrganizationRequestStatus,
}

export interface JoinOrganizationRequest {
    idRequest: number,
    idUser: number,
    siren: string,
    status: OrganizationRequestStatus,
}

export enum OrganizationRequestStatus {
    ACCEPTED = 'Accepter',
    REJECTED = 'refuser',
    PENDING = 'En attente'
}

export interface Organization {
    siren: string;
    name: string;
    headquarters: string;
    typeOrganization: string;
}

export enum EmploymentStatus {
    APPRENTICESHIP = "Alternant",
    EXECUTIVE = "Cadre",
    FIXED_TERM_CONTRACT = "CDD",
    INTERNSHIP = "Stage",
    PARTIAL = 'Temps partiel',
}

export enum RequiredDocument {
    CV = 'CV',
    LM = 'Lettre de motivation',
    ID = 'Pièce d\'identité'
}

export enum Currency {
    EURO ='Euros',
    DOLLAR = 'Dollars',
    YUAN = 'Yuan',
    YEN = 'Yen'
}

export enum Period {
    YEAR = 'Année',
    MONTH = 'Mois',
    DAY = 'Jour',
    HOUR = 'Heure',
}

export interface JobOfferDetails {
    jobId: number,
    offerNum: number,
    siren: string,
    organizationName: string,
    headquarters: string,
    jobName: string,
    jobType: string,
    employmentStatus: EmploymentStatus,
    idManager: '',
    workSchedule: string,
    jobDescription: string,
    missions: string,
    validDate: Date,
    salaryRange: number,
    salaryPerPeriod: Period,
    salaryUnit: Currency,
    status: OfferStatus,
    additionalInfo: string,
    requiredDocuments: RequiredDocument[], 
}

export interface Attachment {
    attachedFilePath: string,
    offerNum: number,
    idPerson: number,
}