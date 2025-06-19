export enum ErrorMessage {
    PATH_NOT_FOUND = "The provided URL was not found",
    EMAIL_CONFLICT = "This email already exist",
    NOT_VALID_PASSWORD = "Password is not valid, it should have at least 12 characters, 1 special, 1 number and one upper case",
    MISSING_PARAMS = "The parameter(s): %s is / are missing",

    EXPIRED_TOKEN = "Token has expired",
    NOT_PROVIDED_TOKEN = "Token not provided",
    TOKEN_ERROR = "Problem occurred when refreshing token",
    NO_ORGANISATION_FOUND = "Organisation not found ",
    NO_ORGANISATION_REQUEST_FOUND = "Organisation request not found",

    NOT_VALID_DATA = "'Invalid input data",
    IS_NOT_RECRUITER = "User is not a recruiter",
    IS_NOT_ADMIN = "User is not an administrator",
    USER_NOT_FOUND = "User not found",
    INCORRECT_ROLE = "You don't have the permission to access to this end-point",

    OFFERS_ERROR = "Error was triggered",
    OFFERS_NOT_FOUND = 'Job offer does not exist',
    OFFERS_ACCESS = 'You cannot access to this offer',

    UNKNOWN_ERROR_TRIGGERED = "An unknown error was triggered",

    JOB_DETAILS_NOT_FOUND = "Job details not found",
    JOB_APPLICATION_ALREADY_EXISTS = "Job application already exists",
    JOB_APPLICATION_NOT_FOUND = "Job application not found",

    BANNED = "Vous etes bannis",
}

export enum SuccessMessages {
    REGISTERED = "Account registered",
    DISCONNECT = "Successfully disconnected",
    ORGANISATION_CREATED = "Organisation successfully created",
    ORGANISATION_REJECTED = "Organisation successfully rejected",
    LOGIN = "Successfully logged in",
    TOKEN_REFRESH = "Token is now refreshed",
    

    OFFER_UPDATED = "The offer is updated",
    OFFER_DELETED = "The offer is deleted",
    OFFER_CREATE = "The offer is created",

    OFFER_CONSTANT_OK = "Constant retrieved",

    JOB_DESCRIPTION = "job description created",

    // Offers
    OFFERS_FILTERED = "Successfully filtered offers",
    
    // Job applications
    JOB_APPLICATION_CREATED = "Job application successfully created",
    JOB_APPLICATION_DELETED = "The application is deleted",

    USER_DELETED = "User is successfully deleted",
    USER_UPDATED = "User is successfully updated",
    USER_SET_ADMIN = "User is successfully set as Admin",

}