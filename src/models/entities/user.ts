
export type User = {
    email: string,
    password: string,
    firstName?: string,
    lastName?: string,
    phoneNumber?: string,
    status: 'inactive' | 'active',
    userType: 'candidate' | 'recruiter' | 'administrator',
    createdAt: Date,
    siren?: string,
};