"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthService = void 0;
const common_1 = require("@nestjs/common");
const user_service_1 = require("../user/user.service");
const jwt_1 = require("@nestjs/jwt");
const google_auth_library_1 = require("google-auth-library");
let AuthService = class AuthService {
    jwtService;
    userService;
    client = new google_auth_library_1.OAuth2Client(process.env.GOOGLE_CLIENT_ID);
    constructor(jwtService, userService) {
        this.jwtService = jwtService;
        this.userService = userService;
    }
    async validateGoogleIdToken(idToken) {
        try {
            const loginTicket = await this.client.verifyIdToken({
                idToken,
                audience: process.env.GOOGLE_CLIENT_ID,
            });
            const payload = loginTicket.getPayload();
            if (!payload) {
                throw new common_1.UnauthorizedException('Invalid login token');
            }
            return {
                email: payload.email,
            };
        }
        catch (error) {
            console.error(error);
            throw new common_1.BadRequestException('Unable to verify token');
        }
    }
    async googleLogin(idToken) {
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
        }
        catch (error) {
            console.error(error);
            throw new common_1.BadRequestException('Unable to verify token');
        }
    }
};
exports.AuthService = AuthService;
exports.AuthService = AuthService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [jwt_1.JwtService,
        user_service_1.UserService])
], AuthService);
//# sourceMappingURL=auth.service.js.map