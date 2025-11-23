import { User } from "src/modules/users/entities/user.entity";

export interface LoginResponse {
    user: Partial<User>;
    accessToken: string;
    refreshToken: string;

}

