import { User, UserStatus, UserType } from '../entities/user';
import * as UserRepository from '../repositories/user-repository';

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

    const emails = await UserRepository.getUserEmails();
    if(emails.includes(email)) {
        throw new Error('Email already exists');
    }
    if(!isPasswordValid(password)) {
        throw new Error('Password is not valid');
    }

    await UserRepository.insert(user);
}

export const login = async (email: string, password: string): Promise<void> => {
    const user = await UserRepository.getUserByEmail(email);
    
    if(user === undefined) {
        throw Error('User not defined');
    }

    if(user.email == email && user.password == password) {
        console.log('ok');
    } else {
        throw Error('Incorrect password');
    }
}

const isPasswordValid = (password: string): boolean => {
    // Check if password contains upper and lowercase characters, number and special character
    const regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).+$/;
    return regex.test(password) && password.length >= 12;
}
