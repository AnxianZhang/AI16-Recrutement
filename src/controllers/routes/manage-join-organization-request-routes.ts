import {acceptJoinOrganizationRequest, rejectJoinOrganizationRequest} from "../join-organization-request-controller";
import {Router} from "express";

const manageJoinOrganizationRequestRouter: Router = Router();

manageJoinOrganizationRequestRouter.put('/:id/accept', acceptJoinOrganizationRequest);
manageJoinOrganizationRequestRouter.put('/:id/reject', rejectJoinOrganizationRequest);

export default manageJoinOrganizationRequestRouter;