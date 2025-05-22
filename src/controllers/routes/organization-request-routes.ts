import {Router} from "express";
import {
    acceptOrganizationRequest,
    createOrganizationRequest,
    getOrganizationRequestById,
    rejectOrganizationRequest
} from "../organization-request-controller";
import {authenticateToken} from "../../middlewares/authenticate-token";
import {checkUserRole} from "../../models/middlewares/check-user-authorities";
import {UserType} from "../../models/entities/user";

const organizationRequestRouter: Router = Router();

organizationRequestRouter.post('/', authenticateToken, checkUserRole(UserType.recruiter, UserType.administrator), createOrganizationRequest);
organizationRequestRouter.get('/:id', authenticateToken, checkUserRole(UserType.administrator), getOrganizationRequestById);
organizationRequestRouter.post('/:id/accept', authenticateToken, checkUserRole(UserType.administrator), acceptOrganizationRequest);
organizationRequestRouter.post('/:id/reject', authenticateToken, checkUserRole(UserType.administrator), rejectOrganizationRequest);

export default organizationRequestRouter;