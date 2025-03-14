import { capitalLetters, letters, numbers, specialCharacters } from '../configs/constants/characters';
import { User } from '../entities/user';
import * as UserRepository from '../repositories/user-repository';

export const register = async (email: string, password: string, firstName?: string, lastName?: string, phoneNumber?: string): Promise<void> => {
    const user: User = {
        firstName,
        lastName,
        email,
        password,
        phoneNumber,
        status: "active",
        userType: 'candidate',
        createdAt: new Date()
    };

    const emails = await UserRepository.getUserEmails();
    if(emails.includes(email)) {
        throw new Error('Email already exists')
    }
    checkPassword(password);

    await UserRepository.insert(user);
}

const checkPassword = (password: string): void => {
    if (password.length < 12) {
        throw new Error("The password is too short");
    }

    if (letters.filter((letter) => password.includes(letter) ).length < 1) {
        throw new Error("The password does not contain lowercase character");
    }

    if (capitalLetters.filter((cap) => password.includes(cap) ).length < 1) {
        throw new Error("The password does not contain uppercase character");
    }
    
    if (numbers.filter((num) => password.includes(num) ).length < 1) {
        throw new Error("The password does not contain number");
    }

    if (specialCharacters.filter((char) => password.includes(char)).length < 1) {
        throw new Error("The password does not contain special characters");
    }
}