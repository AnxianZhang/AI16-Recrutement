import { Router } from 'express';
import * as UserController from '../user-controller';
import {authenticateToken} from "../../middlewares/authenticate-token";

const authRouter = Router();

authRouter.get('/data', authenticateToken, UserController.data);

export default authRouter;