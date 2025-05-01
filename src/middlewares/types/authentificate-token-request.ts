import { Request } from 'express';

import { User } from "../../models/entities/user";

export interface AuthenticateTokenRequest extends Request {
    user?: User
}