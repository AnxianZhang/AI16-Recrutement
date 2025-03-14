import { User } from '../entities/user';
import * as UserRepository from '../repositories/user-repository';

export const register = async (email: string, password: string, firstName: string, lastName: string, phoneNumber?: string): Promise<void> => {
    const user: User = {
        firstName,
        lastName,
        email,
        password,
        phoneNumber,
        status: "active",
        createdAt: new Date(),
    };

    await UserRepository.insert(user);
}
