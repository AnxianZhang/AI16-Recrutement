import { Router } from "express";
import { admin, authentication, candidate, registration } from "../page-controller";
import {paginateData} from "../../middlewares/pagination";
import {getAllOffersWithFiltersQuery} from "../../models/repositories/offer-repository";
import {OfferCard} from "../../helpers/types/card";

const route: Router = Router();

route.get('/', authentication);
route.get('/registration', registration);
route.get('/candidate', paginateData<OfferCard>(getAllOffersWithFiltersQuery), candidate)
route.get('/admin', admin)

export default route;