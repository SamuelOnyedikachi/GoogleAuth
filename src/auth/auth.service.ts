import {
  BadRequestException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { UserService } from 'src/user/user.service';
import { JwtService } from '@nestjs/jwt';
import { OAuth2Client } from 'google-auth-library';

@Injectable()
export class AuthService {
  private client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);
  constructor(
    private readonly jwtService: JwtService,
    private readonly userService: UserService
  ) {}

  async validateGoogleIdToken(idToken: string): Promise<{ email: string }> {
    try {
      const loginTicket = await this.client.verifyIdToken({
        idToken,
        audience: process.env.GOOGLE_CLIENT_ID,
      });
      const payload = loginTicket.getPayload();
      if (!payload) {
        throw new UnauthorizedException('Invalid login token');
      }
      return {
        email: payload.email as string,
      };
    } catch (error) {
      console.error(error);
      throw new BadRequestException('Unable to verify token');
    }
  }

  async googleLogin(idToken: string): Promise<{ accessToken: string }> {
    try {
      const userData = await this.validateGoogleIdToken(idToken);
      let user = await this.userService.findByEmail(userData.email);
      if (!user) {
        user = await this.userService.create(userData);
      }
      const payload = { userId: user.id, email: userData.email };
      return {
        accessToken: this.jwtService.sign(payload),
      };
    } catch (error) {
      console.error(error);
      throw new BadRequestException('Unable to verify token');
    }
  }
}
