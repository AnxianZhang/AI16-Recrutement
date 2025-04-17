import { User, UserStatus, UserType } from '../entities/user';
import * as UserRepository from '../repositories/user-repository';
import {ErrorMessages} from "../../helpers/types/http-response/error-messages";
import {Ai16Exception} from "../../helpers/types/http-response/ai16-Exception";
import {HttpError} from "../../helpers/types/http-response/http-status";

export const register = async (email: string, password: string, firstName?: string, lastName?: string, phoneNumber?: string): Promise<void> => {
    const user: User = {
        firstName,
        lastName,
        email,
        password,
        phoneNumber,
        status: UserStatus.active,
        userType: UserType.candidate,
        createdAt: new Date()
    };

    const emails: string[] = await UserRepository.getUserEmails();

    if(emails.includes(email)) {
        throw new Ai16Exception({
            type: HttpError.CONFLICT,
            description: ErrorMessages.EMAIL_CONFLICT
        });
    }

    if(!isPasswordValid(password)) {
        throw new Ai16Exception({
            type: HttpError.NOT_ACCEPTABLE,
            description: ErrorMessages.NOT_VALID_PASSWORD
        });
    }

    await UserRepository.insert(user);
}

export const login = async (email: string, password: string): Promise<User> => {
    const user = await UserRepository.getUserByEmail(email);

    if(user === undefined) {
        throw new Ai16Exception({
            type: HttpError.NOT_FOUND,
            description: 'User not defined'
        });
    }

    if(user.email == email && user.password == password) {
        return user;
    } else {
        throw new Ai16Exception({
            type: HttpError.NOT_ACCEPTABLE,
            description: 'Incorrect password'
        });
    }
}

const isPasswordValid = (password: string): boolean => {
    // Check if password contains upper and lowercase characters, number and special character
    const regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).+$/;
    return regex.test(password) && password.length >= 12;
}
