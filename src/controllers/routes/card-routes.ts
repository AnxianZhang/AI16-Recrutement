import { Router } from "express";
import {paginateData} from "../../middlewares/pagination";
import {OfferCard} from "../../helpers/types/card";
import {detailsOffer, filterOffers} from "../offer-controller";
import {OfferFilterBuilder} from "../../models/repositories/type/filter-builder";

const offersRouter: Router = Router();

offersRouter.post('/', paginateData<OfferCard>(OfferFilterBuilder), filterOffers);
offersRouter.get('/details/:id', detailsOffer);

export default offersRouter;