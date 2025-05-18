import { Router } from 'express';
import { authenticateToken } from "../../middlewares/authenticate-token";
import * as UserController from '../user-controller';
import {paginateData} from "../../middlewares/pagination";
import {ManageUserCard} from "../../helpers/types/card";
import {ManageUserFilterBuilder} from "../../models/repositories/type/filter-builder";

// Route for all operations related to users like, getting all user, delete .... (CRUD Operation)
const userRoute = Router();

userRoute.get('/data', authenticateToken, UserController.data);
userRoute.post('/', paginateData<ManageUserCard>(ManageUserFilterBuilder), UserController.filterManageUsers);

export default userRoute;