import { Router } from "express";
import {paginateData} from "../../middlewares/pagination";
import {OfferCard} from "../../helpers/types/card";
import {OfferFilterBuilder} from "../../models/repositories/type/filter-builder";
import {detailsOffer, filterOffers} from "../card-controller";

const offersRouter: Router = Router();

offersRouter.post('/', paginateData<OfferCard>(OfferFilterBuilder), filterOffers);
offersRouter.get('/details/:id', detailsOffer);

export default offersRouter;