import { Router } from 'express';
import { authenticateToken } from "../../middlewares/authenticate-token";
import * as UserController from '../user-controller';
import {paginateData} from "../../middlewares/pagination";
import {ManageUserCard} from "../../helpers/types/card";
import {ManageUserFilterBuilder} from "../../models/repositories/type/filter-builder";
import { checkUserRole } from '../../models/middlewares/check-user-authorities';
import { UserType } from '../../models/entities/user';

// Route for all operations related to users like, getting all user, delete .... (CRUD Operation)
const userRoute = Router();

userRoute.get('/data', authenticateToken, UserController.data);
userRoute.post('/', paginateData<ManageUserCard>(ManageUserFilterBuilder), UserController.filterManageUsers);

userRoute.delete('/:id', authenticateToken, checkUserRole(UserType.administrator), UserController.deleteUser);
userRoute.post('/:id/setAdmin', authenticateToken, checkUserRole(UserType.administrator), UserController.setUserAdmin);
userRoute.put('/:id', authenticateToken, checkUserRole(UserType.administrator), UserController.updateUser);

export default userRoute;