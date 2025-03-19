import {Response} from 'express';
import {AuthenticateTokenRequest} from "../middlewares/models/authentificate-token-request";



export const data = async (req: AuthenticateTokenRequest, res: Response): Promise<void> => {
    res.status(200).json(req.user);
}