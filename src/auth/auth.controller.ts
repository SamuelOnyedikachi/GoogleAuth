import { Controller, Post, Body } from '@nestjs/common';
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post('google')
  async googleAuth(@Body('idToken') idToken: string) {
    // Await the result for proper async usage
    return await this.authService.googleLogin(idToken);
  }
}
