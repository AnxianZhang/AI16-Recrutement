import { Router } from 'express';
import { authenticateToken } from "../../middlewares/authenticate-token";
import * as UserController from '../user-controller';

// Route for all operations related to users like, getting all user, delete .... (CRUD Operation)
const userRoute = Router();

userRoute.get('/data', authenticateToken, UserController.data);

export default userRoute;