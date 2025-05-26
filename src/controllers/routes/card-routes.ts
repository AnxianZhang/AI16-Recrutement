import {Router} from "express";
import {OfferCard} from "../../helpers/types/card";
import {paginateData} from "../../middlewares/pagination";
import {OfferFilterBuilder} from "../../models/repositories/type/filter-builder";
import {
    detailsOffer,
    filterOffers,
    requiredDocumentsOffer
} from "../card-controller";
import {authenticateToken} from "../../middlewares/authenticate-token";

const cardRouter: Router = Router();

cardRouter.post('/', paginateData<OfferCard>(OfferFilterBuilder), filterOffers);
cardRouter.get('/details/:id', authenticateToken, detailsOffer);
cardRouter.get('/details/:id/documents', requiredDocumentsOffer);

export default cardRouter;