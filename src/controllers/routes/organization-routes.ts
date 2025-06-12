import {Router} from "express";
import {
    createJobDescription,
    createOffer,
    deleteOffer,
    filterOrganizationSpecificOffers,
    showApplicationOffer,
    updateOffer
} from "../organization-controller";
import {paginateData} from "../../middlewares/pagination";
import {OrganizationOfferCard} from "../../helpers/types/card";
import {OrganizationFilterBuilder} from "../../models/repositories/type/filter-builder";
import {
    organizationCreateJobSchema, organizationCreateOfferSchema,
    organizationUpdateOfferSchema
} from "../../models/entities/schemas/organization-job-offer-schema";
import {getOffersConstants} from "../card-controller";
import {validateSchema} from "../../helpers/validate-schema";

const organizationRouter: Router = Router();

organizationRouter.get('/offer/constants', getOffersConstants);
organizationRouter.put('/offer', validateSchema(organizationUpdateOfferSchema), updateOffer);
organizationRouter.delete('/offer/:id', deleteOffer);
organizationRouter.post('/jobDescription', validateSchema(organizationCreateJobSchema), createJobDescription);
organizationRouter.post('/offer', validateSchema(organizationCreateOfferSchema), createOffer);
organizationRouter.get('/offers', paginateData<OrganizationOfferCard>(OrganizationFilterBuilder), filterOrganizationSpecificOffers);
organizationRouter.get('/offer/:id/applications', showApplicationOffer);

export default organizationRouter;