export enum UserType {
    candidate = 'candidate',
    recruiter = 'recruiter',
    administrator = 'administrator'
}

export enum UserStatus {
    active = 'actif',
    inactive = 'inactif'
}

export interface UserEssentialData {
    idPerson?: number,
    email: string,
    password: string,
    userType: UserType,
    status: UserStatus,
}

export interface User extends UserEssentialData {
    idPerson?: number,
    firstName?: string,
    lastName?: string,
    phoneNumber?: string,
    siren?: string,
    createdAt: Date,
}