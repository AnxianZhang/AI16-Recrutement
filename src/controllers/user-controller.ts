import {Request, Response} from 'express';
import {AuthenticateTokenRequest} from "../middlewares/types/authentificate-token-request";
import {HttpSuccess} from "../helpers/types/http-response/http-status";
import {renderPartialResponse, sendJsonResponse} from "../helpers/send-json-response";
import {SuccessMessages} from "../helpers/types/http-response/error-message";
import {PaginateResponse} from "../middlewares/types/PaginateResponse";
import {ManageUserCard} from "../helpers/types/card";
import {buildManageUserCard} from "../helpers/card-builder";
import * as UserService from '../models/services/user-service';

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

export const deleteUser = async (req: Request, res: Response): Promise<void> => {
    const idUser = parseInt(req.params.id);

    try {
        await UserService.deleteUser(idUser);

        sendJsonResponse(res, {
            type: HttpSuccess.ACCEPTED,
            description: SuccessMessages.USER_DELETED,
        });
    } catch (error) {
        throw error;
    }
}

export const setUserAdmin = async (req: Request, res: Response): Promise<void> => {
    const idUser = parseInt(req.params.id);

    try {
        await UserService.setUserAdmin(idUser);

        sendJsonResponse(res, {
            type: HttpSuccess.ACCEPTED,
            description: SuccessMessages.USER_SET_ADMIN,
        });
    } catch (error) {
        throw error;
    }
}

export const updateUser = async (req: Request, res: Response): Promise<void> => {
    const idUser = parseInt(req.params.id);
    const { firstName, lastName, email, phoneNumber } = req.body;

    try {
        await UserService.updateUser(idUser, firstName, lastName, email, phoneNumber);

        sendJsonResponse(res, {
            type: HttpSuccess.ACCEPTED,
            description: SuccessMessages.USER_UPDATED,
        })
    } catch (error) {
        throw error;
    }
}

export const toggleUser = async (req: AuthenticateTokenRequest, res: Response): Promise<void> => {
    const idUser = parseInt(req.params.id);

    try {
        await UserService.toggleUser(idUser);

        sendJsonResponse(res, {
            type: HttpSuccess.OK,
            description: SuccessMessages.USER_UPDATED,
        });
    } catch (e) {
        throw e;
    }
}