import { Router } from "express";
import {admin, authentication, candidate, recruiter, registration} from "../page-controller";
import {paginateData} from "../../middlewares/pagination";
import {ManageUserCard, OfferCard, OrganizationOfferCard} from "../../helpers/types/card";
import {OfferFilterBuilder, ManageUserFilterBuilder, OrganizationFilterBuilder} from "../../models/repositories/type/filter-builder";
import {authenticateToken} from "../../middlewares/authenticate-token";

const route: Router = Router();

route.get('/', authentication);
route.get('/registration', registration);
route.get('/candidate', paginateData<OfferCard>(OfferFilterBuilder), candidate);
route.get('/manageCandidates', paginateData<ManageUserCard>(ManageUserFilterBuilder), admin);
route.get('/recruiter', authenticateToken, paginateData<OrganizationOfferCard>(OrganizationFilterBuilder), recruiter);

export default route;