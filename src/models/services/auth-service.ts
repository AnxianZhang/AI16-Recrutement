import bcrypt from 'bcrypt';
import { saltRounds } from '../../configs/password-encryption';
import { Ai16Exception } from "../../helpers/types/http-response/ai16-Exception";
import { ErrorMessage } from "../../helpers/types/http-response/error-message";
import { HttpError } from "../../helpers/types/http-response/http-status";
import { User, UserStatus, UserType } from '../entities/user';
import * as UserRepository from '../repositories/user-repository';
import { MAX_ATTEMPTS, BLOCK_TIME } from '../../configs/express-log-limit';

interface FailedAttempt {
    count: number,
    firstAttempt: number,
    blockExpires?: number,
};

const failedAttempts: Record<string, FailedAttempt> = {};


export const register = async (email: string, password: string, firstName?: string, lastName?: string, phoneNumber?: string): Promise<void> => {
    let user: User = {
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

    if (emails.includes(email)) {
        throw new Ai16Exception({
            type: HttpError.CONFLICT,
            description: ErrorMessage.EMAIL_CONFLICT
        });
    }

    if (!isPasswordValid(password)) {
        throw new Ai16Exception({
            type: HttpError.NOT_ACCEPTABLE,
            description: ErrorMessage.NOT_VALID_PASSWORD
        });
    }

    user.password = await hashPassword(user.password);

    await UserRepository.insert(user);
}

export const login = async (email: string, password: string): Promise<User> => {
    const user = await UserRepository.getUserByEmail(email);

    if (!user) {
        throw new Ai16Exception({
            type: HttpError.NOT_FOUND,
            description: 'User not defined'
        });
    }

    if (user.email == email && await verifyPassword(password, user.password)) {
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
    const regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).+$/;
    return regex.test(password) && password.length >= 12;
}

const hashPassword = async (plainPassword: string): Promise<string> => {
    return await bcrypt.hash(plainPassword, saltRounds);
}

const verifyPassword = async (plainPassword: string, hashedPassword: string) => {
  return await bcrypt.compare(plainPassword, hashedPassword);;
}