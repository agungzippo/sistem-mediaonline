import { Controller, Post, Body, Request, UseGuards, Get } from '@nestjs/common';
import { AuthService } from './auth.service';
import { LoginDto, RegisterDto } from './dto/auth.dto';
import { JwtAuthGuard } from './jwt-auth.guard';

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post('login')
  async login(@Request() req: any, @Body() body: LoginDto) {
    const tenantId = req.tenant?.id;
    if (!tenantId) throw new Error('Tenant context missing');

    const user = await this.authService.validateUser(body.email, body.password, tenantId);
    if (!user) {
        throw new Error('Invalid credentials');
    }
    return this.authService.login(user);
  }

  @Post('register')
  async register(@Request() req: any, @Body() body: RegisterDto) {
    const tenantId = req.tenant?.id;
    return this.authService.register(body, tenantId);
  }

  @UseGuards(JwtAuthGuard)
  @Get('profile')
  getProfile(@Request() req: any) {
    return req.user;
  }
}
