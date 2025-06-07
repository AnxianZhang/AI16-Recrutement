import { Router } from "express";
import { upload } from "../../configs/multer";
import { createJobApplication, downloadMyApplication } from "../job-application-controller";

const jobApplicationRouter: Router = Router();

jobApplicationRouter.post('/:idOffer', upload.array('files'), createJobApplication);
jobApplicationRouter.get('/:idOffer/download', downloadMyApplication);

export default jobApplicationRouter;