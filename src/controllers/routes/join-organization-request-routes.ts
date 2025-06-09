import {Router} from "express";
import {createJoinOrganizationRequest,} from "../join-organization-request-controller";

const joinOrganizationRequestRouter: Router = Router();

joinOrganizationRequestRouter.post('/', createJoinOrganizationRequest);

export default joinOrganizationRequestRouter;