import { OrganizationRequestStatus } from "../models/entities/organization";
import { CardTypes } from "./types/card";
import { isAdmin, isCandidate, isRecruiter, isUserActive } from "./status-utils";

// General
const or = (a: any, b: any): boolean => a || b;
const equal = (a: any, b: any): boolean => a === b;
const and = (a: any, b: any): boolean => a && b;

// Card
const isCardOfferType = (type: CardTypes): boolean => type === CardTypes.OFFER;
const isCardManageUserType = (type: CardTypes): boolean => type === CardTypes.MANAGE_USER;
const isCardManageOrganizationType = (type: CardTypes): boolean => type === CardTypes.MANAGE_ORGANIZATION;
const isOrganizationOfferCard = (type: CardTypes): boolean => type === CardTypes.ORGANIZATION_OFFER_CARD;
const isJoinOrganizationRequest = (type: CardTypes): boolean => type === CardTypes.MANAGE_JOIN_REQUEST;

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
    isUserActive,
    isAdmin,
    isRecruiter,
    isCandidate,
    isCardOfferType,
    isCardManageUserType,
    isCardManageOrganizationType,
    isOrganizationRequestStatusPending,
    isOrganizationRequestStatusAccepted,
    isOrganizationRequestStatusRejected,
    isOrganizationOfferCard,
    equal,
    or,
    and,
    isPaginationStart,
    isPaginationEnd,
    isJoinOrganizationRequest,
    forPag: forPaginationHelper,
}