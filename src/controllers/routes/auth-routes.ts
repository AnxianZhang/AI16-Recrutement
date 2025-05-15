import { Router } from "express";
import { validateSchema } from "../../models/middlewares/validate-schema";
import { registerSchema } from "../../models/entities/schemas/register-schema";
import { login, logout, refreshAccessToken, register } from "../auth-controller";
import { loginSchema } from "../../models/entities/schemas/login-schema";

const authRouter: Router = Router();

authRouter.post('/register', validateSchema(registerSchema), register);
authRouter.post('/login', validateSchema(loginSchema), login);
authRouter.delete('/logout', logout);
authRouter.get('/refresh', refreshAccessToken);

export default authRouter;