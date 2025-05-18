enum UserCardStatus {
    ACTIVE = "actif",
    INACTIVE = "inactif",
}

enum ManageOrganisationCardStatus {
    DENIED = "refuser",
    ACCEPTED = "accepter",
}

export enum OfferStatus {
    PUBLISHED = "publiée",
    NOT_PUBLISHED = "non publiée",
    EXPIRED = "expirée",
}

/**
 * To be specified when sending data to front
 */
export enum CardTypes {
    OFFER = "offer",
    MANAGE_USER = "manageUser",
    MANAGE_ORGANIZATION = "manageOrganisation",
    ORGANIZATION_OFFER_CARD = "organizationOfferCard"
}

export interface Card {
    cardId: number,
    name: string,
    subName: string,
}

export interface OfferCard extends Card {
    address: string,
    publishedSince: string,
}

export interface OrganizationOfferCard extends OfferCard {
    offerStatus: OfferStatus,
}

export interface ManageUserCard extends Card {
    email: string,
    userStatus: UserCardStatus,
}

export interface ManageOrganisationCard extends Card {
    organisationStatus?: ManageOrganisationCardStatus,
}