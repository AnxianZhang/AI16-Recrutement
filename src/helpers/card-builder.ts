import {Card, CardTypes, OfferCard} from "./types/card";

enum CardButtonColor {
    CYAN = "btn-add",
    RED = "btn-remove",
    YELLOW = "btn-update",
}

interface CardButton {
    name: string,
    cssClass: CardButtonColor,
}

interface CardResponse {
    type: CardTypes,
    contents: Card[],
    buttons: CardButton[]
}

export const buildOfferCard = (content: OfferCard[]): CardResponse => ({
    type: CardTypes.OFFER,
    contents: content,
    buttons: [
        {
            name: "Candidater",
            cssClass: CardButtonColor.YELLOW,
        }
    ],
})

export const buildManageUserCard = (content: OfferCard[]) => ({
    type: CardTypes.MANAGE_USER,
    contents: content,
})

export const buildManageOrganizationCard = (content: OfferCard[]) => ({
    type: CardTypes.MANAGE_ORGANIZATION,
    contents: content,
})