import { Router } from "express";
import { upload } from "../../configs/multer";
import {createJobApplication, downloadCandidateApplication, downloadMyApplication, filterUserApplication} from "../job-application-controller";
import {paginateData} from "../../middlewares/pagination";
import {OfferCard} from "../../helpers/types/card";
import {OfferCandidateFilterBuilder} from "../../models/repositories/type/filter-builder";

const jobApplicationRouter: Router = Router();

jobApplicationRouter.get('/', paginateData<OfferCard>(OfferCandidateFilterBuilder), filterUserApplication)
jobApplicationRouter.post('/:idOffer', upload.array('files'), createJobApplication);
jobApplicationRouter.get('/:idOffer/download', downloadMyApplication);
jobApplicationRouter.get('/:idOffer/:idPerson/download', downloadCandidateApplication);

export default jobApplicationRouter;