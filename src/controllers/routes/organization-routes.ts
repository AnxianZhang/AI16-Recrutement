import { Router } from "express";
import { authenticateToken } from "../../middlewares/authenticate-token";
import { deleteOrganizationById, getOrganizationById, updateOrganizationById } from "../organization-controller-2";
import { validateSchema } from "../../models/middlewares/validate-schema";
import { organizationSchema } from "../../models/entities/schemas/organization-schema";
import { checkUserIsRecruiterOrAdmin } from "../../models/middlewares/check-user-authorities";

const organizationRouter: Router = Router();

organizationRouter.get('/:siren', authenticateToken, getOrganizationById);
organizationRouter.get('/', authenticateToken, getOrganizationById);
organizationRouter.put('/:siren', authenticateToken, checkUserIsRecruiterOrAdmin, validateSchema(organizationSchema), updateOrganizationById);
organizationRouter.delete('/:siren', authenticateToken, deleteOrganizationById);

export default organizationRouter;