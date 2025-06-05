import {Router} from "express";
import {admin, authentication, candidate, myJobApplications, recruiter, registration} from "../page-controller";
import {paginateData} from "../../middlewares/pagination";
import {ManageUserCard, OfferCard, OrganizationOfferCard} from "../../helpers/types/card";
import {
    ManageUserFilterBuilder,
    OfferCandidateFilterBuilder,
    OfferFilterBuilder,
    OrganizationFilterBuilder
} from "../../models/repositories/type/filter-builder";
import {authenticateToken} from "../../middlewares/authenticate-token";
import {checkUserRole} from "../../models/middlewares/check-user-authorities";
import {UserType} from "../../models/entities/user";
import {defaultPageRedirection} from "../default-page-redirection";

const route: Router = Router();

route.get('/', authentication);
route.get('/defaultRedirection', defaultPageRedirection);
route.get('/registration', registration);
route.get('/candidate', authenticateToken, paginateData<OfferCard>(OfferFilterBuilder), candidate);
route.get('/myJobApplications', authenticateToken, paginateData<OfferCard>(OfferCandidateFilterBuilder), myJobApplications);
route.get('/admin', authenticateToken, checkUserRole(UserType.administrator), paginateData<ManageUserCard>(ManageUserFilterBuilder), admin);
route.get('/recruiter', authenticateToken, checkUserRole(UserType.recruiter), paginateData<OrganizationOfferCard>(OrganizationFilterBuilder), recruiter);

export default route;