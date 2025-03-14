import app from ".";
import * as UserController from "./controllers/user-controller";

app.use('/api/auth/register', UserController.register);