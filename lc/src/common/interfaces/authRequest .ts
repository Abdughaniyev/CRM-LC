import { Request } from 'express';
import { JwtUser } from './jwtUser';

export interface AuthRequest extends Request {
    user: JwtUser;
}