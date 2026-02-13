import { UserService } from 'src/user/user.service';
import { JwtService } from '@nestjs/jwt';
export declare class AuthService {
    private readonly jwtService;
    private readonly userService;
    private client;
    constructor(jwtService: JwtService, userService: UserService);
    validateGoogleIdToken(idToken: string): Promise<{
        email: string;
    }>;
    googleLogin(idToken: string): Promise<{
        accessToken: string;
    }>;
}
