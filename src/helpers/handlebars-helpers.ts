import {UserType} from "../models/entities/user";

const isAdmin = (role: UserType) => role == UserType.administrator;

export const HandlebarsHelpers = {
    isAdmin,
}