import { Router } from "express";
import { filterOffers } from "../offer-controller";
import {paginateData} from "../../middlewares/pagination";
import {getAllOffersWithFiltersQuery} from "../../models/services/offer-services";
import {JobOfferCardsData} from "../../models/entities/offer";

const offersRouter: Router = Router();

offersRouter.post('/', paginateData<JobOfferCardsData>(getAllOffersWithFiltersQuery), filterOffers);

export default offersRouter;