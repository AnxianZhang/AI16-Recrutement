import {Request, Response} from "express";
import {PaginateResponse} from "../middlewares/types/PaginateResponse";
import {ManageJoinRequestCard} from "../helpers/types/card";
import {renderPartialResponse} from "../helpers/send-json-response";
import {buildManageJoinOrganizationRequest} from "../helpers/card-builder";

export const manageJoinOrganization = async (req: Request, res: Response): Promise<void> => {
    const {content, pagination}: PaginateResponse<ManageJoinRequestCard> = res.locals?.paginatedData;
    renderPartialResponse(res, 'card-list', {
        cards: buildManageJoinOrganizationRequest(content),
        pagination
    });
}