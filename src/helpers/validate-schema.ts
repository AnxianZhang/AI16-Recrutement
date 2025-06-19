import {NextFunction, Request, Response} from "express";
import {Validator, Schema} from "jsonschema";
import {ErrorMessage} from "./types/http-response/error-message";
import {sendJsonResponse} from "./send-json-response";
import {HttpError} from "./types/http-response/http-status";

export const validateSchema = (schema: Schema) => (req: Request, res: Response, next: NextFunction): void => {
    const validator = new Validator();
    const validationResult = validator.validate(req.body, schema);

    if (!validationResult.valid) {
        const errors = validationResult.errors.map((e) => {
            return {
                message: e.message,
                path: e.property,
                type: e.name
            };
        });

        sendJsonResponse(res, {
            type: HttpError.NOT_ALLOWED,
            description: ErrorMessage.NOT_VALID_DATA,
            errors: errors,
        });

        return;
    }

    next();
};