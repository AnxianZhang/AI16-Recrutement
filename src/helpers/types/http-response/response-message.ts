import {ErrorMessage, SuccessMessages} from "./error-message";
import {HttpStatus} from "./http-status";

export interface ResponseMessage {
    type: HttpStatus,
    description: ErrorMessage | SuccessMessages | string,
    errors?: {},
    contents?: {},
}