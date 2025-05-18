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

export const buildOfferCard = (content: Card[]): CardResponse => ({
    type: CardTypes.OFFER,
    contents: content,
    buttons: [
        {
            name: "Candidater",
            cssClass: CardButtonColor.YELLOW,
        }
    ],
})

export const buildOrganizationOfferCard = (content: Card[]): CardResponse => ({
    type: CardTypes.ORGANIZATION_OFFER_CARD,
    contents: content,
    buttons: [
        {
            name: "Modifier",
            cssClass: CardButtonColor.YELLOW,
        }
    ],
})

export const buildManageUserCard = (content: Card[]): CardResponse => ({
    type: CardTypes.MANAGE_USER,
    contents: content,
    buttons: [
        {
            name: 'Mettre à jour',
            cssClass: CardButtonColor.YELLOW,
        }
    ]
})

// TODO
// export const buildManageOrganizationCard = (content: Card[]): CardResponse => ({
//     type: CardTypes.MANAGE_ORGANIZATION,
//     contents: content,
// })