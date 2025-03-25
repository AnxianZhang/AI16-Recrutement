import {Response} from 'express';
import {AuthenticateTokenRequest} from "../middlewares/types/authentificate-token-request";
import {HttpSuccess} from "../middlewares/types/http-status";



export const data = async (req: AuthenticateTokenRequest, res: Response): Promise<void> => {
    res.status(HttpSuccess.FOUND).json(req.user);
}