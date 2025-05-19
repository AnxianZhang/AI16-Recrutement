import { Router } from "express";
import { authenticateToken } from "../../middlewares/authenticate-token";
import { checkUserIsAdmin, checkUserIsRecruiterOrAdmin } from "../../models/middlewares/check-user-authorities";
import { acceptJoinOrganizationRequest, createJoinOrganizationRequest, rejectJoinOrganizationRequest } from "../join-organization-request-controller";

const joinOrganizationRequestRouter: Router = Router();

joinOrganizationRequestRouter.post('/', authenticateToken, checkUserIsRecruiterOrAdmin, createJoinOrganizationRequest);
joinOrganizationRequestRouter.post('/:id/accept', authenticateToken, checkUserIsAdmin, acceptJoinOrganizationRequest);
joinOrganizationRequestRouter.post('/:id/reject', authenticateToken, checkUserIsAdmin, rejectJoinOrganizationRequest);

export default joinOrganizationRequestRouter;