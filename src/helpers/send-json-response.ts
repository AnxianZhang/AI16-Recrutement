import {Response} from "express";
import {ResponseMessage} from "./types/http-response/response-message";

export const sendJsonResponse = (res: Response, responseMessage: ResponseMessage): void => {
    res.status(responseMessage.type.status).json({...responseMessage});
};

export const renderPartialResponse = (res: Response, partialName: string, content: {}): void => {
    res.render(`partials/${partialName}`, {layout: false, ...content});
}