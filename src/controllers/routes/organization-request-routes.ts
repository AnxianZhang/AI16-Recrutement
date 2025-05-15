import { Router } from "express";
import { createOrganizationRequest, getOrganizationRequestById, rejectOrganizationRequest, acceptOrganizationRequest } from "../organization-request-controller";
import { authenticateToken } from "../../middlewares/authenticate-token";
import { checkUserIsAdmin, checkUserIsRecruiterOrAdmin } from "../../models/middlewares/check-user-authorities";

const organizationRequestRouter: Router = Router();

organizationRequestRouter.post('/', authenticateToken, checkUserIsRecruiterOrAdmin, createOrganizationRequest);
organizationRequestRouter.get('/:id', authenticateToken, checkUserIsAdmin, getOrganizationRequestById);
organizationRequestRouter.post('/:id/accept', authenticateToken, checkUserIsAdmin, acceptOrganizationRequest);
organizationRequestRouter.post('/:id/reject', authenticateToken, checkUserIsAdmin, rejectOrganizationRequest);

export default organizationRequestRouter;