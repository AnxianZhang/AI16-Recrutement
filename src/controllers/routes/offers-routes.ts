import { Router } from "express";
import { detailsOffer, filterOffers } from "../organization-controller";

const offersRouter: Router = Router();

offersRouter.post('/filter', filterOffers);
offersRouter.get('/details/:id', detailsOffer);

export default offersRouter;