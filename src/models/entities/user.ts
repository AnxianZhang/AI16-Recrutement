
export type User = {
    firstName: string,
    lastName: string,
    email: string,
    password: string,
    phoneNumber?: string,
    status: "inactive" | "active",
    createdAt: Date,
    siren?: string,
};