import { Ai16Exception } from '../../helpers/types/http-response/ai16-Exception';
import { ErrorMessage } from '../../helpers/types/http-response/error-message';
import { HttpError } from '../../helpers/types/http-response/http-status';
import { User, UserStatus, UserType } from '../entities/user';
import * as UserRepository from '../repositories/user-repository';
import { isAdmin, isUserActive } from "../../helpers/status-utils";

export const checkIsUserRecruiterInOrganizationOrThrow = async (email: string, siren: string): Promise<void> => {
    const user = await UserRepository.getUserByEmail(email);
    if (user?.userType === UserType.administrator) { return; }

    if (!user || !user.siren || user.siren !== siren) {
        throw new Ai16Exception({
            type: HttpError.UNAUTHORISED,
            description: 'User is not recruiter in the organization',
        });
    }
}

export const getUserById = async (idUser: number): Promise<User> => {
    const user = await UserRepository.getUserById(idUser);
    if (!user) {
        throw new Ai16Exception({
            type: HttpError.UNAUTHORISED,
            description: ErrorMessage.USER_NOT_FOUND,
        });
    }

    return user;
}

export const deleteUser = async (idUser: number): Promise<void> => {
    const user = await getUserById(idUser);
    if (!user.idPerson) {
        throw new Ai16Exception({
            type: HttpError.UNAUTHORISED,
            description: ErrorMessage.USER_NOT_FOUND,
        });
    }

    if (isAdmin(user.userType)) {
        await UserRepository.deleteAdminByIdPerson(user.idPerson);
    }
    await UserRepository.deleteUserByIdPerson(user.idPerson);
}

export const setUserAdmin = async (idUser: number): Promise<void> => {
    const user = await getUserById(idUser);
    if (!user.idPerson) {
        throw new Ai16Exception({
            type: HttpError.UNAUTHORISED,
            description: ErrorMessage.USER_NOT_FOUND,
        });
    }

    await UserRepository.updateUserToAdminByIdPerson(idUser);
}

export const updateUser = async (idUser: number, firstName: string, lastName: string, email: string, phoneNumber: string): Promise<void> => {
    const user = await getUserById(idUser);
    if (!user.idPerson) {
        throw new Ai16Exception({
            type: HttpError.UNAUTHORISED,
            description: ErrorMessage.USER_NOT_FOUND,
        });
    }

    await UserRepository.updateUserByIdPerson(idUser, firstName, lastName, email, phoneNumber);
}

export const toggleUser = async (idUser: number): Promise<void> => {
    const user: User = await getUserById(idUser);

    if (!user.idPerson) {
        throw new Ai16Exception({
            type: HttpError.UNAUTHORISED,
            description: ErrorMessage.USER_NOT_FOUND,
        });
    }

    await UserRepository.toggleUser(idUser, isUserActive(user.status) ? UserStatus.inactive : UserStatus.active);
}