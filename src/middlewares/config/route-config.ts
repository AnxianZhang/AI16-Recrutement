import {UserType} from "../../models/entities/user";

export const ROUTE_CONFIG = {
    PUBLIC_PAGES: [
        '/',
        '/registration',
        '/notFound',
    ],

    LOGIN_PAGES: [
        '/'
    ],

    PAGE_ACCESS: {
        '/admin': [UserType.administrator],
        '/manageJoinOrganizationRequest': [UserType.administrator],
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
        '/api/manageOrganization',
        '/api/jobApplication',
        '/api/joinOrganizationRequest',
        '/api/manageJoinOrganizationRequest',
        '/api/organizationRequest',
        '/api/manageOrganizationRequest'
    ],

    PUBLIC_API_PATTERNS: [
        '/api/auth'
    ],

    API_ACCESS: {
        '/api/user': [UserType.administrator],
        '/api/card/user': [UserType.administrator],
        '/api/card': [UserType.candidate, UserType.recruiter],
        '/api/jobApplication': [UserType.candidate, UserType.recruiter],

        '/api/organization': [UserType.recruiter],
        '/api/manageOrganization': [UserType.administrator],

        '/api/organizationRequest': [UserType.candidate],
        '/api/manageOrganizationRequest': [UserType.administrator],

        '/api/joinOrganizationRequest': [UserType.candidate],
        '/api/manageJoinOrganizationRequest': [UserType.administrator],
    } as Record<string, UserType[]>
};