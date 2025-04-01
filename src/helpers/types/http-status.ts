export interface HttpStatus {
    name: string,
    status: number,
}

export const HttpSuccess: Record<string, HttpStatus> = {
    OK: {name: "OK", status: 200},
    CREATED: {name: "CREATED", status: 201},
    ACCEPTED: {name: "ACCEPTED", status: 202},
    NON_AUTHORITATIVE_INFORMATION: {name: "NON_AUTHORITATIVE_INFORMATION", status: 203},
    NO_CONTENT: {name: "NO_CONTENT", status: 204},
    RESET_CONTENT: {name: "RESET_CONTENT", status: 205},
    PARTIAL_CONTENT: {name: "PARTIAL_CONTENT", status: 206},
    FOUND: {name: "FOUND", status: 302},
    NOT_MODIFIED: {name: "NOT_MODIFIED", status: 304},
};

export const HttpError: Record<string, HttpStatus> = {
    BAD_REQUEST: {name: "BAD_REQUEST", status: 400},
    UNAUTHORISED: {name: "UNAUTHORISED", status: 401},
    FORBIDDEN: {name: "FORBIDDEN", status: 403},
    NOT_FOUND: {name: "NOT_FOUND", status: 404},
    NOT_ALLOWED: {name: "NOT_ALLOWED", status: 405},
    NOT_ACCEPTABLE: {name: "NOT_ACCEPTABLE", status: 406},
    CONFLICT: {name: "CONFLICT", status: 409},
    INTERNAL_SERVER_ERROR: {name: "INTERNAL_SERVER_ERROR", status: 500},
};