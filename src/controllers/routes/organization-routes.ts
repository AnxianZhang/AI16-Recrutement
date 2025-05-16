import { Router } from "express";
import { authenticateToken } from "../../middlewares/authenticate-token";
import {deleteOrganizationById, filterOrganizationSpecificOffers, getOrganizationById, updateOrganizationById} from "../organization-controller";
import { validateSchema } from "../../models/middlewares/validate-schema";
import { organizationSchema } from "../../models/entities/schemas/organization-schema";
import { checkUserIsRecruiterOrAdmin } from "../../models/middlewares/check-user-authorities";
import {paginateData} from "../../middlewares/pagination";
import {OrganizationOfferCard} from "../../helpers/types/card";
import {OrganizationFilterBuilder} from "../../models/repositories/type/filter-builder";

const organizationRouter: Router = Router();

organizationRouter.get('/:siren', authenticateToken, getOrganizationById);
organizationRouter.post('/offers', authenticateToken, paginateData<OrganizationOfferCard>(OrganizationFilterBuilder), filterOrganizationSpecificOffers);
organizationRouter.get('/', authenticateToken, getOrganizationById);
organizationRouter.put('/:siren', authenticateToken, checkUserIsRecruiterOrAdmin, validateSchema(organizationSchema), updateOrganizationById);
organizationRouter.delete('/:siren', authenticateToken, deleteOrganizationById);

export default organizationRouter;