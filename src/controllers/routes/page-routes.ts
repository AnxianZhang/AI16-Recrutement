import { Router } from "express";
import { authentication, registration } from "../page-controller";

const route: Router = Router();

route.get('/', authentication);
route.get('/registration', registration);

export default route;