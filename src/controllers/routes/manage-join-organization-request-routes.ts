import {acceptJoinOrganizationRequest, rejectJoinOrganizationRequest} from "../join-organization-request-controller";
import {Router} from "express";

const manageJoinOrganizationRequestRouter: Router = Router();

manageJoinOrganizationRequestRouter.post('/:id/accept', acceptJoinOrganizationRequest);
manageJoinOrganizationRequestRouter.post('/:id/reject', rejectJoinOrganizationRequest);

export default manageJoinOrganizationRequestRouter;