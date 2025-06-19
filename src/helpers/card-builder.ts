import { Card, CardTypes } from "./types/card";

enum CardButtonColor {
    CYAN = "btn-add",
    RED = "btn-remove",
    YELLOW = "btn-update",
}

interface CardButton {
    name: string,
    cssClass: CardButtonColor,
    buttonData?: string,
}

interface CardResponse {
    type: CardTypes,
    contents: Card[],
    apiClick?: string,
    buttons: CardButton[]
}

export const buildOfferCard = (content: Card[]): CardResponse => ({
    type: CardTypes.OFFER,
    contents: content,
    apiClick: "/api/card/offer/details/__CARD_ID__",
    buttons: [
        {
            name: "Candidater",
            cssClass: CardButtonColor.YELLOW,
            buttonData: 'create-application',
        }
    ],
})

export const buildMyJobApplicationCard = (content: Card[]): CardResponse => ({
    type: CardTypes.OFFER,
    contents: content,
    apiClick: "/api/card/offer/details/__CARD_ID__/application",
    buttons: [],
})

export const buildOrganizationOfferCard = (content: Card[]): CardResponse => ({
    type: CardTypes.ORGANIZATION_OFFER_CARD,
    contents: content,
    apiClick: "/api/card/offer/details/__CARD_ID__",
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
    apiClick: "/api/card/user/details/__CARD_ID__",
    buttons: [
        {
            name: 'Mettre à jour',
            cssClass: CardButtonColor.YELLOW,
        }
    ]
})

export const buildManageJoinOrganizationRequest = (content: Card[]): CardResponse => ({
    type: CardTypes.MANAGE_JOIN_REQUEST,
    contents: content,
    apiClick: "/api/card/joinRequest/details/__CARD_ID__",
    buttons: [
        {
            name: 'Accepter',
            cssClass: CardButtonColor.CYAN,
            buttonData: 'accept-join-request',
        },
        {
            name: 'Refuser',
            cssClass: CardButtonColor.RED,
            buttonData: 'deny-join-request',
        },
    ]
})