export interface HttpStatus {
    name: string,
    status: number,
}

export class HttpSuccess {
    static OK: HttpStatus= {name: "OK", status: 200};
    static CREATED: HttpStatus = {name: "CREATED", status: 201};
    static ACCEPTED: HttpStatus = {name: "ACCEPTED", status: 202};
    static NON_AUTHORITATIVE_INFORMATION: HttpStatus = {name: "NON_AUTHORITATIVE_INFORMATION", status: 203};
    static NO_CONTENT: HttpStatus = {name: "NO_CONTENT", status: 204};
    static RESET_CONTENT: HttpStatus = {name: "RESET_CONTENT", status: 205};
    static PARTIAL_CONTENT: HttpStatus = {name: "PARTIAL_CONTENT", status: 206};
    static FOUND: HttpStatus = {name: "FOUND", status: 302};
    static NOT_MODIFIED: HttpStatus = {name: "NOT_MODIFIED", status: 304};
}

export class HttpError {
    static BAD_REQUEST: HttpStatus = {name: "BAD_REQUEST", status: 400};
    static UNAUTHORISED: HttpStatus = {name: "UNAUTHORISED", status: 401};
    static FORBIDDEN: HttpStatus = {name: "FORBIDDEN", status: 403};
    static NOT_FOUND: HttpStatus = {name: "NOT_FOUND", status: 404}
    static NOT_ALLOWED: HttpStatus = {name: "NOT_ALLOWED", status: 405};
    static NOT_ACCEPTABLE: HttpStatus = {name: "NOT_ACCEPTABLE", status: 406};
    static CONFLICT: HttpStatus = {name: "CONFLICT", status: 409};
    static TOO_MANY_REQUESTS: HttpStatus = {name: "TOO_MANY_REQUESTS", status: 429};
    static INTERNAL_SERVER_ERROR: HttpStatus = {name: "INTERNAL_SERVER_ERROR", status: 500};
}