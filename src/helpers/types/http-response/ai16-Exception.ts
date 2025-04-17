import {HttpError} from "./http-status";
import {ResponseMessage} from "./response-message";
import {ErrorMessages} from "./error-messages";

/**
 * Use case:
 *  1. if in a service / repository the error that will be thrown
 *     is considered as an internal server one, juste throw the default Error class
 *
 *  2. if you assume that is a 400 error and not a 500 one, you need to create
 *     a new instance of this class
 *
 *  3. the cached exception in controllers is only deconstructed with the spread operator and
 *     given to the getError methode
 */
export class Ai16Exception extends Error {
    constructor(public readonly responseMessage: ResponseMessage) {
        super(responseMessage.description);
    }

    /**
     * Log the error and return a ResponseMessage based on an error
     * @param error
     */
    public static getError(error: unknown): ResponseMessage {
        console.error(error);

        if (error instanceof Ai16Exception)
            return error.responseMessage;
        else if (error instanceof Error)
            return {
                type: HttpError.INTERNAL_SERVER_ERROR,
                description: error.message,
                errors: error.stack
            };
        return {
            type: HttpError.INTERNAL_SERVER_ERROR,
            description: ErrorMessages.UNKNOWN_ERROR_TRIGGERED,
            errors: {error}
        };
    }
}