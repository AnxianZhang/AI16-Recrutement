import {OrganizationRequestStatus} from "../../models/entities/organization";
import { UserStatus } from "../../models/entities/user";

enum UserCardStatus {
    ACTIVE = "actif",
    INACTIVE = "inactif",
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
    MANAGE_JOIN_REQUEST = "mageJoinRequest",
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
    userStatus: UserStatus,
}

export interface ManageJoinRequestCard extends Card {
    status: OrganizationRequestStatus,
}