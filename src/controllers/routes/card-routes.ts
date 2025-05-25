import {Router} from "express";
import {OfferCard} from "../../helpers/types/card";
import {paginateData} from "../../middlewares/pagination";
import {OfferFilterBuilder} from "../../models/repositories/type/filter-builder";
import {
    detailsOffer,
    filterOffers,
    requiredDocumentsOffer,
    updateOffer
} from "../card-controller";
import {authenticateToken} from "../../middlewares/authenticate-token";
import {checkUserRole} from "../../models/middlewares/check-user-authorities";
import {UserType} from "../../models/entities/user";
import {validateSchema} from "../../models/middlewares/validate-schema";
import {organizationOfferSchema} from "../../models/entities/schemas/organization-offer-schema";

const cardRouter: Router = Router();

cardRouter.post('/', paginateData<OfferCard>(OfferFilterBuilder), filterOffers);
cardRouter.put('/', validateSchema(organizationOfferSchema), authenticateToken, checkUserRole(UserType.recruiter), updateOffer);
cardRouter.get('/details/:id', authenticateToken, detailsOffer);
cardRouter.get('/details/:id/documents', requiredDocumentsOffer);

export default cardRouter;