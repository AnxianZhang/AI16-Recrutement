import {Router} from "express";
import {OfferCard} from "../../helpers/types/card";
import {paginateData} from "../../middlewares/pagination";
import {OfferFilterBuilder} from "../../models/repositories/type/filter-builder";
import {
    detailsMyApplication,
    detailsOffer,
    detailsUser,
    filterOffers,
    requiredDocumentsOffer
} from "../card-controller";
import { deleteMyApplication } from "../job-application-controller";

const cardRouter: Router = Router();

cardRouter.get('/offer/', paginateData<OfferCard>(OfferFilterBuilder), filterOffers);
cardRouter.get('/offer/details/:id',detailsOffer);
cardRouter.get('/offer/details/:id/application', detailsMyApplication);
cardRouter.get('/offer/details/:id/documents', requiredDocumentsOffer);
cardRouter.delete('/offer/details/:id/application', deleteMyApplication)

cardRouter.get('/user/details/:id', detailsUser);

export default cardRouter;