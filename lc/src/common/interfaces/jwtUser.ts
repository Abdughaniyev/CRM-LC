import { RoleEnum } from "../enums/RoleEnum";

export interface JwtUser {
    id: string;
    email: string;
    roleEnum: RoleEnum;
}
