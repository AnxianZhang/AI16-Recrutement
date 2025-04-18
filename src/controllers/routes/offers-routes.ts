import { Router } from "express";
import { filterOffers } from "../offer-controller";

const offersRouter: Router = Router();

offersRouter.post('/filter', filterOffers);

export default offersRouter;