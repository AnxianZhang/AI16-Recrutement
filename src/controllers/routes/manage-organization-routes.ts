import {Router} from 'express'
import {deleteOrganizationById, getOrganizationById, updateOrganizationById} from "../organization-controller";
import {validateSchema} from "../../models/middlewares/validate-schema";
import {organizationSchema} from "../../models/entities/schemas/organization-schema";

const router: Router = Router()

router.delete('/:siren', deleteOrganizationById);
router.put('/:siren', validateSchema(organizationSchema), updateOrganizationById);
router.get('/:siren', getOrganizationById);


export default router;