import {UserType} from "../models/entities/user";

export const isAdmin = (role: UserType): boolean => role == UserType.administrator;
export const isCandidate = (role: UserType): boolean => role == UserType.candidate;
export const isRecruiter = (role: UserType): boolean => role == UserType.recruiter;
