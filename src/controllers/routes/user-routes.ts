import { Router } from 'express';
import * as UserController from '../user-controller';
import {paginateData} from "../../middlewares/pagination";
import {ManageUserCard} from "../../helpers/types/card";
import {ManageUserFilterBuilder} from "../../models/repositories/type/filter-builder";

// Route for all operations related to users like, getting all user, delete .... (CRUD Operation)
const userRoute = Router();

userRoute.get('/data', UserController.data);
userRoute.get('/', paginateData<ManageUserCard>(ManageUserFilterBuilder), UserController.filterManageUsers);

userRoute.delete('/:id', UserController.deleteUser);
userRoute.post('/:id/setAdmin', UserController.setUserAdmin);
userRoute.put('/:id', UserController.updateUser);
userRoute.put('/status/:id', UserController.toggleUser);

export default userRoute;