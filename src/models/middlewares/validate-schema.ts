import { NextFunction, Request, Response } from "express";
import { Validator, Schema } from "jsonschema";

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

        res.status(400).json({
            status: 'error',
            code: 400,
            message: 'Invalid input data',
            errors,
        });

        return;
    }

    next();
};