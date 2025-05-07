import { Router } from "express";
import { admin, authentication, candidate, registration } from "../page-controller";
import {paginateData} from "../../middlewares/pagination";
import {ManageUserCard, OfferCard} from "../../helpers/types/card";
import {OfferFilterBuilder, ManageUserFilterBuilder} from "../../models/repositories/type/filter-builder";

const route: Router = Router();

route.get('/', authentication);
route.get('/registration', registration);
route.get('/candidate', paginateData<OfferCard>(OfferFilterBuilder), candidate)
route.get('/admin', paginateData<ManageUserCard>(ManageUserFilterBuilder), admin)

export default route;