export enum UserType {
    candidate = 'candidate',
    recruiter = 'recruiter',
    administrator = 'administrator'
}

export enum UserStatus {
    active = 'active',
    inactive = 'inactive'
}

export interface UserEssentialData {
    idPerson?: number,
    email: string,
    password: string,
    userType: UserType,
}

export interface User extends UserEssentialData {
    idPerson?: number,
    firstName?: string,
    lastName?: string,
    phoneNumber?: string,
    siren?: string,
    status: UserStatus,
    createdAt: Date,
}