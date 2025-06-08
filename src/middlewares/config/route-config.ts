import {UserType} from "../../models/entities/user";

export const ROUTE_CONFIG = {
    PUBLIC_PAGES: [
        '/',
        '/registration'
    ],

    LOGIN_PAGES: [
        '/'
    ],

    PAGE_ACCESS: {
        '/admin': [UserType.administrator],
        '/recruiter': [UserType.recruiter],
        '/candidate': [UserType.candidate],
        '/myJobApplications': [UserType.candidate],
    } as Record<string, UserType[]>,

    DEFAULT_PAGES: {
        [UserType.administrator]: '/admin',
        [UserType.recruiter]: '/recruiter',
        [UserType.candidate]: '/candidate'
    } as Record<UserType, string>,

    PROTECTED_API_PATTERNS: [
        '/api/user',
        '/api/card',
        '/api/organization',
        '/api/jobApplication',
        '/api/joinOrganizationRequest',
        '/api/organizationRequest'
    ],

    PUBLIC_API_PATTERNS: [
        '/api/auth'
    ],

    API_ACCESS: {
        '/api/user': [UserType.administrator],
        '/api/card': [...Object.values(UserType)],
        '/api/organizationRequest': [UserType.candidate],
        '/api/organizationRequest/': [UserType.administrator],
        '/api/joinOrganizationRequest': [UserType.candidate],
        '/api/joinOrganizationRequest/': [UserType.administrator],
        '/api/jobApplication': [UserType.candidate],
    } as Record<string, UserType[]>
};