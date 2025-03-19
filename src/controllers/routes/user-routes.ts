import { Router } from 'express';
import * as UserController from '../user-controller';
import {authenticateToken} from "../../middlewares/authenticate-token";

// Route for all operations related to users like, getting all user, delete .... (CRUD Operation)
const userRoute = Router();

userRoute.get('/data', authenticateToken, UserController.data);

export default userRoute;