import {CardTypes, OfferCard} from "./types/card";

export const buildOfferCard = (content: OfferCard[]) => ({
    type: CardTypes.OFFER,
    contents: content
})

export const buildManageUserCard = (content: OfferCard[]) => ({
    type: CardTypes.MANAGE_USER,
    contents: content,
})

export const buildManageOrganizationCard = (content: OfferCard[]) => ({
    type: CardTypes.MANAGE_ORGANIZATION,
    contents: content,
})