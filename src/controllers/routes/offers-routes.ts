import { Router } from "express";
import { filterOffers } from "../organization-controller";

const offersRouter: Router = Router();

offersRouter.post('/filter', filterOffers);

export default offersRouter;