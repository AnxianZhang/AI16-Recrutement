import {Router} from "express";
import {authenticateToken} from "../../middlewares/authenticate-token";
import {checkUserRole} from "../../models/middlewares/check-user-authorities";
import {
    acceptJoinOrganizationRequest,
    createJoinOrganizationRequest,
    rejectJoinOrganizationRequest
} from "../join-organization-request-controller";
import {UserType} from "../../models/entities/user";

const joinOrganizationRequestRouter: Router = Router();

joinOrganizationRequestRouter.post('/', authenticateToken, checkUserRole(UserType.administrator, UserType.recruiter), createJoinOrganizationRequest);
joinOrganizationRequestRouter.post('/:id/accept', authenticateToken, checkUserRole(UserType.administrator), acceptJoinOrganizationRequest);
joinOrganizationRequestRouter.post('/:id/reject', authenticateToken, checkUserRole(UserType.administrator), rejectJoinOrganizationRequest);

export default joinOrganizationRequestRouter;