export interface OrganizationRequest {
    idRequest?: number,
    idRecruiter: number,
    name: string, 
    siren: string, 
    headquarters: string,
    typeOrganization: string,
}

enum OfferStatus{
    NOT_PUBLISHED = 'not published',
    PUBLISHED = 'published',
    EXPIRED = 'expired',
}

export interface Offer {
    num?: number,
    jodId: number,
    status: OfferStatus,
    validDate: Date,
    additionalInfo: string
}