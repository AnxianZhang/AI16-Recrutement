import { Router } from "express";
import { filterOffers } from "../offer-controller";
import {paginateData} from "../../middlewares/pagination";
import {getAllOffersWithFiltersQuery} from "../../models/services/offer-services";
import {OfferCard} from "../../helpers/types/card";

const offersRouter: Router = Router();

offersRouter.post('/', paginateData<OfferCard>(getAllOffersWithFiltersQuery), filterOffers);

export default offersRouter;