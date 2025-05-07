enum UserCardStatus {
    ACTIVE = "actif",
    INACTIVE = "inactif",
}

enum ManageOrganisationCardStatus {
    DENIED = "refuser",
    ACCEPTED = "accepter",
}

/**
 * To be specified when sending data to front
 */
export enum CardTypes {
    OFFER = "offer",
    MANAGE_USER = "manageUser",
    MANAGE_ORGANIZATION = "manageOrganisation"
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

export interface ManageUserCard extends Card {
    email: string,
    userStatus: UserCardStatus,
}

export interface ManageOrganisationCard extends Card {
    organisationStatus?: ManageOrganisationCardStatus,
}