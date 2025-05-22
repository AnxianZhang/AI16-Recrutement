import { OrganizationRequest, OrganizationRequestStatus } from "../models/entities/organization";
import { UserType } from "../models/entities/user";
import { CardTypes } from "./types/card";

// General
const equal = (o: any, oo: any): boolean => o === oo;
const isAdmin = (role: UserType): boolean => role == UserType.administrator;

// Card
const isCardOfferType = (type: CardTypes): boolean => type === CardTypes.OFFER;
const isCardManageUserType = (type: CardTypes): boolean => type === CardTypes.MANAGE_USER;
const isCardManageOrganizationType = (type: CardTypes): boolean => type === CardTypes.MANAGE_ORGANIZATION;
const isOrganizationOfferCard = (type: CardTypes): boolean => type === CardTypes.ORGANIZATION_OFFER_CARD;

// Organization Request
const isOrganizationRequestStatusPending = (or: OrganizationRequestStatus): boolean => or === OrganizationRequestStatus.PENDING;
const isOrganizationRequestStatusAccepted = (or: OrganizationRequestStatus): boolean => or === OrganizationRequestStatus.ACCEPTED;
const isOrganizationRequestStatusRejected = (or: OrganizationRequestStatus): boolean => or === OrganizationRequestStatus.REJECTED;

// Pagination
const isPaginationStart = (page: number): boolean => page === 1;
const isPaginationEnd = (page: number, maxPage: number): boolean => page === maxPage;
const forPaginationHelper = (page: number, maxPage: number, limit: number, html: any): string => {
    const half: number = Math.floor(limit / 2);
    let startPage: number = page - half;
    let endPage: number = page + half;

    if (startPage < 1) {
        startPage = 1;
        endPage = limit;
    }

    if (endPage > maxPage) {
        endPage = maxPage;
        startPage = Math.max(1, endPage - limit + 1);
    }

    let res: string = '';
    for (let i: number = startPage; i <= endPage; i++) {
        res += html.fn({
            index: i,
            isTheSelectedPage: i === page,
        });
    }
    return res;
};


export const HandlebarsHelpers = {
    isAdmin,
    isCardOfferType,
    isCardManageUserType,
    isCardManageOrganizationType,
    isOrganizationRequestStatusPending,
    isOrganizationRequestStatusAccepted,
    isOrganizationRequestStatusRejected,
    isOrganizationOfferCard,
    equal,
    isPaginationStart,
    isPaginationEnd,
    forPag: forPaginationHelper,
}