import {Router} from "express";
import {
    acceptOrganizationRequest,
    createOrganizationRequest,
    getOrganizationRequestById,
    rejectOrganizationRequest
} from "../organization-request-controller";

const organizationRequestRouter: Router = Router();

organizationRequestRouter.post('/', createOrganizationRequest);
organizationRequestRouter.get('/:id', getOrganizationRequestById);
organizationRequestRouter.post('/:id/accept', acceptOrganizationRequest);
organizationRequestRouter.post('/:id/reject', rejectOrganizationRequest);

export default organizationRequestRouter;