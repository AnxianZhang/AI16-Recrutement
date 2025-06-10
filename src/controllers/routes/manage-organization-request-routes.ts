import {Router} from "express";
import {
    acceptOrganizationRequest,
    getOrganizationRequestById,
    rejectOrganizationRequest
} from "../organization-request-controller";
import {paginateData} from "../../middlewares/pagination";
import {ManageJoinRequestCard} from "../../helpers/types/card";
import {ManageJoinRequestCardBuilder} from "../../models/repositories/type/filter-builder";
import {manageJoinOrganization} from "../manage-organization-controller";

const manageOrganizationRequestRouter: Router = Router();

manageOrganizationRequestRouter.get('/:id', getOrganizationRequestById);
manageOrganizationRequestRouter.post('/:id/accept', acceptOrganizationRequest);
manageOrganizationRequestRouter.post('/:id/reject', rejectOrganizationRequest);
manageOrganizationRequestRouter.post('/requests', paginateData<ManageJoinRequestCard>(ManageJoinRequestCardBuilder), manageJoinOrganization)

export default manageOrganizationRequestRouter;