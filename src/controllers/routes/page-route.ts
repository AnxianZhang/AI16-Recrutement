import Express from "express";
import {authentication, registration} from "../page-controllers";

const route: Express.Router = Express.Router();

route.get('/', authentication);
route.get('/registration', registration);

export default route;