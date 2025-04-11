import { Router } from "express";
import { filterOffers } from "../organization-controller";

const organizationRouter: Router = Router();

organizationRouter.post('/filterOffers', filterOffers);

export default organizationRouter;