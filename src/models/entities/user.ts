export enum UserType {
    candidate,
    recruiter, 
    administrator
};

export enum UserStatus {
    active,
    inactive
};

export interface User {
    email: string,
    password: string,
    firstName?: string,
    lastName?: string,
    phoneNumber?: string,
    status: UserStatus,
    userType: UserType,
    createdAt: Date,
    siren?: string,
};