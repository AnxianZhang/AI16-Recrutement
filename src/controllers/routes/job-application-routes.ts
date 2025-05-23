import { Router } from "express";
import { upload } from "../../configs/multer";
import { authenticateToken } from "../../middlewares/authenticate-token";
import { createJobApplication } from "../job-application-controller";

const jobApplicationRouter: Router = Router();

jobApplicationRouter.post('/:idOffer', authenticateToken, upload.array('files'), createJobApplication);

export default jobApplicationRouter;