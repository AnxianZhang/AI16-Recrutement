import { UserType } from "../models/entities/user";
import { FilterTypes } from "./types/filters";
import { CardTypes } from "./types/card";

const isAdmin = (role: UserType): boolean => role == UserType.administrator;

const getInputName = (type: FilterTypes, groupTitle: string, entityName: string) => (
    type === FilterTypes.CHECK_BOX ? entityName : groupTitle
);

const isCardOfferType = (type: CardTypes): boolean => type === CardTypes.OFFER;
const isCardManageUserType = (type: CardTypes): boolean => type === CardTypes.MANAGE_USER;
const isCardManageOrganizationType = (type: CardTypes): boolean => type === CardTypes.MANAGE_ORGANIZATION;

export const HandlebarsHelpers = {
    isAdmin,
    getInputName,
    isCardOfferType,
    isCardManageUserType,
    isCardManageOrganizationType,
}