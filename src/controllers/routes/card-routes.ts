import { Router } from "express";
import { OfferCard } from "../../helpers/types/card";
import { paginateData } from "../../middlewares/pagination";
import { OfferFilterBuilder } from "../../models/repositories/type/filter-builder";
import { detailsMyApplication, detailsOffer, filterOffers, requiredDocumentsOffer } from "../card-controller";

const offersRouter: Router = Router();

offersRouter.post('/', paginateData<OfferCard>(OfferFilterBuilder), filterOffers);
offersRouter.get('/details/:id', detailsOffer);
offersRouter.get('/details/:id/application', detailsMyApplication);
offersRouter.get('/details/:id/documents', requiredDocumentsOffer);

export default offersRouter;