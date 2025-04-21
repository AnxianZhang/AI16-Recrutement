import { Router } from "express";
import { admin, authentication, candidate, registration } from "../page-controller";
import {paginateData} from "../../middlewares/pagination";
import {JobOfferCardsData} from "../../models/entities/offer";
import {getAllOffersWithFiltersQuery} from "../../models/repositories/offer-repository";

const route: Router = Router();

route.get('/', authentication);
route.get('/registration', registration);
route.get('/candidate', paginateData<JobOfferCardsData>(getAllOffersWithFiltersQuery), candidate)
route.get('/admin', admin)

export default route;