import { Router } from "express";
import { admin, authentication, candidate, registration } from "../page-controller";

const route: Router = Router();

route.get('/', authentication);
route.get('/registration', registration);
route.get('/candidate', candidate)
route.get('/admin', admin)

export default route;