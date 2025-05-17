import { Router } from "express";
import {paginateData} from "../../middlewares/pagination";
import {getAllOffersWithFiltersQuery} from "../../models/services/offer-services";
import {OfferCard} from "../../helpers/types/card";
import {detailsOffer, filterOffers, requiredDocumentsOffer} from "../offer-controller";

const offersRouter: Router = Router();

offersRouter.post('/', paginateData<OfferCard>(getAllOffersWithFiltersQuery), filterOffers);
offersRouter.get('/details/:id', detailsOffer);
offersRouter.get('/details/:id/documents', requiredDocumentsOffer);

export default offersRouter;