import { Router } from "express";
import { loginLimiter } from "../../configs/express-log-limit";
import { loginSchema } from "../../models/entities/schemas/login-schema";
import { registerSchema } from "../../models/entities/schemas/register-schema";
import { validateSchema } from "../../models/middlewares/validate-schema";
import { login, logout, refreshAccessToken, register } from "../auth-controller";

const authRouter: Router = Router();

authRouter.post('/register', validateSchema(registerSchema), register);
authRouter.post('/login', validateSchema(loginSchema), loginLimiter, login);
authRouter.delete('/logout', logout);
authRouter.get('/refresh', refreshAccessToken);

export default authRouter;