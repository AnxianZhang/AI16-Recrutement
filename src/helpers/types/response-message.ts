import {ErrorMessages, SuccessMessages} from "./error-messages";
import {HttpStatus} from "./http-status";

export interface ResponseMessage {
    type: HttpStatus,
    description: ErrorMessages | SuccessMessages | string,
    errors?: {},
    contents?: {},
}