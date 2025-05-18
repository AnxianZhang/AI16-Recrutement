import { Router } from "express";
import {paginateData} from "../../middlewares/pagination";
import {getAllOffersWithFiltersQuery} from "../../models/services/offer-services";
import {OfferCard} from "../../helpers/types/card";
import {detailsOffer, filterOffers} from "../card-controller";

const offersRouter: Router = Router();

offersRouter.post('/offer', paginateData<OfferCard>(getAllOffersWithFiltersQuery), filterOffers);
offersRouter.get('/offer/details/:id', detailsOffer);

export default offersRouter;