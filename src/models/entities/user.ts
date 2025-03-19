export enum UserType {
    candidate = 'candidate',
    recruiter = 'recruiter', 
    administrator = 'administrator'
};

export enum UserStatus {
    active = 'active',
    inactive = 'inactive'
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