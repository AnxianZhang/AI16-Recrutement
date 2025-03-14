import Express from "express";
import {configureHandlebars} from "./midlewares/handlebars";
import layoutRoute from "./controllers/routes/page-route";

const App: Express.Express = Express();

configureHandlebars(App);

App.use(Express.json());
App.use(Express.urlencoded({
    extended: true,
}));

App.use('/', layoutRoute);

export default App;