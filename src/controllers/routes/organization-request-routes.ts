import { Router } from "express";
import { login, register } from "../auth-controller";

const organizationRequestRouter: Router = Router();

organizationRequestRouter.post('/', register);
organizationRequestRouter.get('/login', login);

export default organizationRequestRouter;