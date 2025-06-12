import {Router} from "express";
import {
    createJobDescription,
    createOffer,
    deleteOffer,
    filterOrganizationSpecificOffers,
    updateOffer,
    getOrganizationById,
    showApplicationOffer,
    updateOrganizationById,
    deleteOrganizationById
} from "../organization-controller";
import { organizationSchema } from "../../models/entities/schemas/organization-schema";
import { paginateData } from "../../middlewares/pagination";
import { OrganizationOfferCard } from "../../helpers/types/card";
import { OrganizationFilterBuilder } from "../../models/repositories/type/filter-builder";
import { UserType } from "../../models/entities/user";
import { getOffersConstants } from "../card-controller";
import { checkUserRole } from "../../helpers/check-user-authorities";
import { validateSchema } from "../../helpers/validate-schema";
import { authenticateToken } from "../../middlewares/redirect";
import { organizationUpdateOfferSchema } from "../../models/entities/schemas/organization-job-offer-schema";

const organizationRouter: Router = Router();

organizationRouter.get('/offer/constants', getOffersConstants);
organizationRouter.put('/offer', validateSchema(organizationUpdateOfferSchema), authenticateToken, checkUserRole(UserType.recruiter), updateOffer);
organizationRouter.delete('/offer/:id', authenticateToken, checkUserRole(UserType.recruiter), deleteOffer);
organizationRouter.get('/:siren', authenticateToken, getOrganizationById);
organizationRouter.post('/offers', authenticateToken, paginateData<OrganizationOfferCard>(OrganizationFilterBuilder), filterOrganizationSpecificOffers);
organizationRouter.get('/', authenticateToken, getOrganizationById);
organizationRouter.put('/:siren', authenticateToken, checkUserRole(UserType.administrator, UserType.recruiter), validateSchema(organizationSchema), updateOrganizationById);
organizationRouter.delete('/:siren', authenticateToken, deleteOrganizationById);
organizationRouter.get('/offer/:id/applications', authenticateToken, showApplicationOffer);

export default organizationRouter;