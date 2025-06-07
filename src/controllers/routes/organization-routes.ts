import {Router} from "express";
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
import {getOffersConstants} from "../card-controller";

const organizationRouter: Router = Router();

organizationRouter.get('/offer/constants', checkUserRole(UserType.recruiter), getOffersConstants);
organizationRouter.put('/offer', validateSchema(organizationUpdateOfferSchema), checkUserRole(UserType.recruiter), updateOffer);
organizationRouter.delete('/offer/:id', checkUserRole(UserType.recruiter), deleteOffer);
organizationRouter.get('/:siren', getOrganizationById);
organizationRouter.post('/jobDescription', validateSchema(organizationCreateJobSchema), checkUserRole(UserType.recruiter), createJobDescription);
organizationRouter.post('/offer', validateSchema(organizationCreateOfferSchema), checkUserRole(UserType.recruiter), createOffer);
organizationRouter.post('/offers', paginateData<OrganizationOfferCard>(OrganizationFilterBuilder), filterOrganizationSpecificOffers);
organizationRouter.get('/', getOrganizationById);
organizationRouter.put('/:siren', checkUserRole(UserType.administrator, UserType.recruiter), validateSchema(organizationSchema), updateOrganizationById);
organizationRouter.delete('/:siren', deleteOrganizationById);

export default organizationRouter;