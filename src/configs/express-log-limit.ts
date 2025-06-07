import rateLimit from "express-rate-limit";
import { HttpError } from "../helpers/types/http-response/http-status";

export const BLOCK_TIME = 15 * 60 * 1000; // 15 minutes
export const MAX_ATTEMPTS = 5;

export const loginLimiter = rateLimit({
    windowMs: BLOCK_TIME, // 15 minutes
    max: MAX_ATTEMPTS,
    message: {
        type: HttpError.TOO_MANY_REQUESTS,
        description: "Too many requests, please try again later."
    }
});