import { Router } from 'express';
import * as UserController from '../user-controller';
import { validateSchema } from '../../models/middlewares/validate-schema';
import { userSchema } from '../../models/entities/schemas/user-schema';

const authRouter = Router();
authRouter.post('/register/', validateSchema(userSchema), UserController.register);
authRouter.post('/login/', UserController.login);

export default authRouter;