import { AuthService } from './auth.service';
export declare class AuthController {
    private authService;
    constructor(authService: AuthService);
    googleAuth(idToken: string): Promise<{
        accessToken: string;
    }>;
}
