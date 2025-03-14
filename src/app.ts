import Express from 'express';
import userRouter from "./controllers/routes/user-routes";

const app = Express();
app.use(Express.json());

app.use('/api/auth/register', userRouter);

export default app;