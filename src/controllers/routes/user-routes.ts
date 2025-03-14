import express from 'express';
import * as UserController from '../user-controller';

const userRouter = express.Router();
userRouter.post('/', UserController.register);

export default userRouter;