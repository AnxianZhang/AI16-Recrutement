import {Request, Response} from 'express';
import {AuthenticateTokenRequest} from "../middlewares/types/authentificate-token-request";
import {HttpSuccess} from "../helpers/types/http-response/http-status";
import {renderPartialResponse, sendJsonResponse} from "../helpers/send-json-response";
import {SuccessMessages} from "../helpers/types/http-response/error-message";
import {PaginateResponse} from "../middlewares/types/PaginateResponse";
import {ManageUserCard} from "../helpers/types/card";
import {buildManageUserCard} from "../helpers/card-builder";

export const data = async (req: AuthenticateTokenRequest, res: Response): Promise<void> => {
    sendJsonResponse(res, {
        type: HttpSuccess.FOUND,
        description: SuccessMessages.ORGANISATION_CREATED,
        contents: req.user,
    });
}

export const filterManageUsers = async (req: Request, res: Response): Promise<void> => {
    const {content, pagination}: PaginateResponse<ManageUserCard> = res.locals?.paginatedData;
    renderPartialResponse(res, 'card-list', {
        cards: buildManageUserCard(content),
        pagination
    });
}