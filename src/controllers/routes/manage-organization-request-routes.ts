import {Router} from "express";
import {
    acceptOrganizationRequest,
    getOrganizationRequestById,
    rejectOrganizationRequest
} from "../organization-request-controller";

const manageOrganizationRequestRouter: Router = Router();

manageOrganizationRequestRouter.get('/:id', getOrganizationRequestById);
manageOrganizationRequestRouter.post('/:id/accept', acceptOrganizationRequest);
manageOrganizationRequestRouter.post('/:id/reject', rejectOrganizationRequest);

export default manageOrganizationRequestRouter;