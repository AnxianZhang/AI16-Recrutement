import {Router} from "express";
import {validateSchema} from "../../models/middlewares/validate-schema";
import {userSchema} from "../../models/entities/schemas/user-schema";
import {login, logout, refreshAccessToken, register} from "../auth-controller";

const authRouter: Router = Router();

authRouter.post('/register', validateSchema(userSchema), register);
authRouter.post('/login', login);
authRouter.delete('/logout', logout);
authRouter.post('/token', refreshAccessToken);

export default authRouter;