import { Router } from "express";
import { upload } from "../../configs/multer";
import { authenticateToken } from "../../middlewares/authenticate-token";
import { createJobApplication, downloadMyApplication } from "../job-application-controller";

const jobApplicationRouter: Router = Router();

jobApplicationRouter.post('/:idOffer', authenticateToken, upload.array('files'), createJobApplication);
jobApplicationRouter.get('/:idOffer/download', authenticateToken, downloadMyApplication);

export default jobApplicationRouter;