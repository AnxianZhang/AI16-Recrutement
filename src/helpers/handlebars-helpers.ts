import { UserType } from "../models/entities/user";
import { FilterTypes } from "./types/filters";

const isAdmin = (role: UserType) => role == UserType.administrator;
const getInputName = (type: FilterTypes, groupeTitle: string, entiteName: string) => (
    type === FilterTypes.CHECK_BOX ? entiteName : groupeTitle
);

export const HandlebarsHelpers = {
    isAdmin,
    getInputName
}