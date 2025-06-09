import {Router} from 'express'
import {deleteOrganizationById, getOrganizationById, updateOrganizationById} from "../organization-controller";
import {organizationSchema} from "../../models/entities/schemas/organization-schema";
import {validateSchema} from "../../helpers/validate-schema";

const router: Router = Router()

router.delete('/:siren', deleteOrganizationById);
router.put('/:siren', validateSchema(organizationSchema), updateOrganizationById);
router.get('/:siren', getOrganizationById);


export default router;