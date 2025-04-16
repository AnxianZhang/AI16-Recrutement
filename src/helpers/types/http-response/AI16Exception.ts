import {HttpError, HttpStatus} from "./http-status";
import {ResponseMessage} from "./response-message";
import {ErrorMessages} from "./error-messages";

export default class AI16Exception extends Error {
    constructor(public readonly responseMessage: ResponseMessage) {
        super(responseMessage.description);
    }

    private static isAnInstanceOfAI16Exception(error: unknown): boolean {
        return error instanceof AI16Exception;
    }

    public static getError(error: unknown): AI16Exception | string {
        if (this.isAnInstanceOfAI16Exception(error))
            return error as AI16Exception
        else if (error instanceof Error)
            return error.message;
        return new AI16Exception({
            type: HttpError.INTERNAL_SERVER_ERROR,
            description: ErrorMessages.UNKNOWN_ERROR_TRIGGERED
        });
    }
}