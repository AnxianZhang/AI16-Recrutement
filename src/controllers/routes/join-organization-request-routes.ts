import {Router} from "express";
import {
    acceptJoinOrganizationRequest,
    createJoinOrganizationRequest,
    rejectJoinOrganizationRequest
} from "../join-organization-request-controller";

const joinOrganizationRequestRouter: Router = Router();

joinOrganizationRequestRouter.post('/', createJoinOrganizationRequest);
joinOrganizationRequestRouter.post('/:id/accept', acceptJoinOrganizationRequest);
joinOrganizationRequestRouter.post('/:id/reject', rejectJoinOrganizationRequest);

export default joinOrganizationRequestRouter;