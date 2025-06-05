import {Router} from "express";
import {OfferCard} from "../../helpers/types/card";
import {paginateData} from "../../middlewares/pagination";
import {OfferFilterBuilder} from "../../models/repositories/type/filter-builder";
import {
    detailsMyApplication,
    detailsOffer,
    filterOffers,
    getOffersConstants,
    requiredDocumentsOffer
} from "../card-controller";
import {authenticateToken} from "../../middlewares/authenticate-token";
import {checkUserRole} from "../../models/middlewares/check-user-authorities";
import {UserType} from "../../models/entities/user";

const cardRouter: Router = Router();

cardRouter.post('/', paginateData<OfferCard>(OfferFilterBuilder), filterOffers);
cardRouter.get('/constants', authenticateToken, checkUserRole(UserType.recruiter), getOffersConstants);
cardRouter.get('/details/:id', authenticateToken,detailsOffer);
cardRouter.get('/details/:id/application', detailsMyApplication);
cardRouter.get('/details/:id/documents', requiredDocumentsOffer);

export default cardRouter;