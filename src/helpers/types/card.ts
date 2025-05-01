enum CardButtonColor {
    CYAN = ".btn-add",
    RED = ".btn-remove",
    YELLOW = ".btn-update",
}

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

interface CardButton {
    name: string,
    cssClass: CardButtonColor,
}

export interface Card {
    cardId: number,
    title: string,
    name: string,
    buttons: CardButton[],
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