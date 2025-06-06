import {Router} from "express";
import {authenticateToken} from "../../middlewares/authenticate-token";
import {
    createJobDescription, createOffer,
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
import {
    organizationCreateJobSchema, organizationCreateOfferSchema,
    organizationUpdateOfferSchema
} from "../../models/entities/schemas/organization-job-offer-schema";

const organizationRouter: Router = Router();

organizationRouter.put('/offer', validateSchema(organizationUpdateOfferSchema), authenticateToken, checkUserRole(UserType.recruiter), updateOffer);
organizationRouter.delete('/offer/:id', authenticateToken, checkUserRole(UserType.recruiter), deleteOffer);
organizationRouter.get('/:siren', authenticateToken, getOrganizationById);
organizationRouter.post('/jobDescription', validateSchema(organizationCreateJobSchema), authenticateToken, checkUserRole(UserType.recruiter), createJobDescription);
organizationRouter.post('/offer', validateSchema(organizationCreateOfferSchema), authenticateToken, checkUserRole(UserType.recruiter), createOffer);
organizationRouter.post('/offers', authenticateToken, paginateData<OrganizationOfferCard>(OrganizationFilterBuilder), filterOrganizationSpecificOffers);
organizationRouter.get('/', authenticateToken, getOrganizationById);
organizationRouter.put('/:siren', authenticateToken, checkUserRole(UserType.administrator, UserType.recruiter), validateSchema(organizationSchema), updateOrganizationById);
organizationRouter.delete('/:siren', authenticateToken, deleteOrganizationById);

export default organizationRouter;