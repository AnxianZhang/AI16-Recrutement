import { Router } from "express";
import {
    admin,
    authentication,
    candidate,
    manageJoinOrganizationRequest,
    myJobApplications, notFound,
    recruiter,
    registration
} from "../page-controller";
import { paginateData } from "../../middlewares/pagination";
import { ManageJoinRequestCard, ManageUserCard, OfferCard, OrganizationOfferCard } from "../../helpers/types/card";
import {
    ManageJoinRequestCardBuilder,
    ManageUserFilterBuilder,
    OfferCandidateFilterBuilder,
    OfferFilterBuilder,
    OrganizationFilterBuilder
} from "../../models/repositories/type/filter-builder";

const route: Router = Router();

route.get('/', authentication);
route.get('/notFound', notFound);
route.get('/registration', registration);

route.get('/candidate', paginateData<OfferCard>(OfferFilterBuilder), candidate);
route.get('/myJobApplications', paginateData<OfferCard>(OfferCandidateFilterBuilder), myJobApplications);
route.get('/admin', paginateData<ManageUserCard>(ManageUserFilterBuilder), admin);
route.get('/manageJoinOrganizationRequest', paginateData<ManageJoinRequestCard>(ManageJoinRequestCardBuilder), manageJoinOrganizationRequest);
route.get('/recruiter', paginateData<OrganizationOfferCard>(OrganizationFilterBuilder), recruiter);

export default route;