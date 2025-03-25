import {HttpError, HttpSuccess} from "./http-status";

export class ApplicationError extends Error {
    constructor(private readonly errorName: string, private readonly errorStatus: HttpError | HttpSuccess, private readonly description: string) {
        super(description);

        Error.captureStackTrace(this); // only keep stack trace related to this ApplicationError
    }

    public getErrorName(): string {
        return this.name;
    }

    public getErrorStatus(): HttpError | HttpSuccess {
        return this.errorStatus;
    }

    public getDescription(): string {
        return this.description;
    }
}