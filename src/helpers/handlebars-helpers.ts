import { UserType } from "../models/entities/user";
import { FilterTypes } from "./types/filters";

const isAdmin = (role: UserType) => role == UserType.administrator;

const getInputName = (type: FilterTypes, groupTitle: string, entityName: string) => (
    type === FilterTypes.CHECK_BOX ? entityName : groupTitle
);

export const HandlebarsHelpers = {
    isAdmin,
    getInputName
}