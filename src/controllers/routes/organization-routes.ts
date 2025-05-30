import {Router} from "express";
import {authenticateToken} from "../../middlewares/authenticate-token";
import {
    deleteOffer,
    deleteOrganizationById,
    filterOrganizationSpecificOffers,
    getOrganizationById, updateOffer,
    updateOrganizationById
} from "../organization-controller";
import {validateSchema} from "../../models/middlewares/validate-schema";
import {organizationSchema} from "../../models/entities/schemas/organization-schema";
import {checkUserRole} from "../../models/middlewares/check-user-authorities";
import {paginateData} from "../../middlewares/pagination";
import {OrganizationOfferCard} from "../../helpers/types/card";
import {OrganizationFilterBuilder} from "../../models/repositories/type/filter-builder";
import {UserType} from "../../models/entities/user";
import {organizationOfferSchema} from "../../models/entities/schemas/organization-offer-schema";

const organizationRouter: Router = Router();

organizationRouter.put('/offer', validateSchema(organizationOfferSchema), authenticateToken, checkUserRole(UserType.recruiter), updateOffer);
organizationRouter.delete('/offer/:id', authenticateToken, checkUserRole(UserType.recruiter), deleteOffer);
organizationRouter.get('/:siren', authenticateToken, getOrganizationById);
organizationRouter.post('/offers', authenticateToken, paginateData<OrganizationOfferCard>(OrganizationFilterBuilder), filterOrganizationSpecificOffers);
organizationRouter.get('/', authenticateToken, getOrganizationById);
organizationRouter.put('/:siren', authenticateToken, checkUserRole(UserType.administrator, UserType.recruiter), validateSchema(organizationSchema), updateOrganizationById);
organizationRouter.delete('/:siren', authenticateToken, deleteOrganizationById);

export default organizationRouter;