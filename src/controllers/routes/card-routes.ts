import {Router} from "express";
import {OfferCard} from "../../helpers/types/card";
import {paginateData} from "../../middlewares/pagination";
import {OfferFilterBuilder} from "../../models/repositories/type/filter-builder";
import {
    detailsMyApplication,
    detailsOffer,
    detailsUser,
    filterOffers,
    getOffersConstants,
    requiredDocumentsOffer
} from "../card-controller";
import {authenticateToken} from "../../middlewares/authenticate-token";
import {checkUserRole} from "../../models/middlewares/check-user-authorities";
import {UserType} from "../../models/entities/user";

const cardRouter: Router = Router();

cardRouter.post('/offer/', paginateData<OfferCard>(OfferFilterBuilder), filterOffers);
cardRouter.get('/offer/constants', authenticateToken, checkUserRole(UserType.recruiter), getOffersConstants);
cardRouter.get('/offer/details/:id', authenticateToken,detailsOffer);
cardRouter.get('/offer/details/:id/application', detailsMyApplication);
cardRouter.get('/offer/details/:id/documents', requiredDocumentsOffer);
cardRouter.get('/user/details/:id', detailsUser);

export default cardRouter;