import {Response} from "express";
import {ResponseMessage} from "./types/http-response/response-message";

export const sendResponse = (res: Response, responseMessage: ResponseMessage): void => {
    res.status(responseMessage.type.status).json({...responseMessage});
};