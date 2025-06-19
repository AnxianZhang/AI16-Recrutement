import {UserType} from "../models/entities/user";
import {isAdmin, isRecruiter} from "./status-utils";

export const getUrlByRole = (userType: UserType): string => {
    if (isAdmin(userType))
        return '/admin';
    else if (isRecruiter(userType))
        return '/recruiter';
    return '/candidate';
}