import {Router} from "express";
import {createOrganizationRequest} from "../organization-request-controller";

const organizationRequestRouter: Router = Router();

organizationRequestRouter.post('/', createOrganizationRequest);

export default organizationRequestRouter;