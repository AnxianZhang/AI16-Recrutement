import {Response} from 'express';
import {AuthenticateTokenRequest} from "../middlewares/types/authentificate-token-request";
import {SuccessResponse} from "../middlewares/types/response-status";



export const data = async (req: AuthenticateTokenRequest, res: Response): Promise<void> => {
    res.status(SuccessResponse.FOUND).json(req.user);
}