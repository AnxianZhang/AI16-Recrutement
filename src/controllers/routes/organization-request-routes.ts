import { Router } from "express";
import { createOrganizationRequest, getOrganizationRequestById } from "../organization-request-controller";
import { authenticateToken } from "../../middlewares/authenticate-token";
import { checkUserIsRecruiterOrAdmin } from "../../models/middlewares/check-user-authorities";

const organizationRequestRouter: Router = Router();

organizationRequestRouter.post('/', authenticateToken, checkUserIsRecruiterOrAdmin, createOrganizationRequest);
organizationRequestRouter.get('/:id', authenticateToken, getOrganizationRequestById);

export default organizationRequestRouter;