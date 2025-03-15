import { Router } from 'express';
import * as UserController from '../user-controller';
import { validateSchema } from '../../models/middlewares/validate-schema';
import { userSchema } from '../../models/entities/schemas/user-schema';

const userRouter = Router();
userRouter.post('/', validateSchema(userSchema), UserController.register);

export default userRouter;