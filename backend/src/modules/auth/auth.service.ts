import { Injectable, UnauthorizedException } from '@nestjs/common';
import { UsersService } from '../users/users.service';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
  constructor(
    private usersService: UsersService,
    private jwtService: JwtService,
  ) {}

  async validateUser(email: string, pass: string, tenantId: string): Promise<any> {
    const user = await this.usersService.findByEmail(email, tenantId);
    if (user && (await bcrypt.compare(pass, user.password))) {
      const { password, ...result } = user;
      return result;
    }
    return null;
  }

  async login(user: any) {
    const payload = { email: user.email, sub: user.id, tenantId: user.tenantId, role: user.role };
    return {
      access_token: this.jwtService.sign(payload),
    };
  }

  async register(data: any, tenantId: string) {
    // Check if user exists
    const exists = await this.usersService.findByEmail(data.email, tenantId);
    if (exists) {
        throw new Error('User already exists in this tenant');
    }
    return this.usersService.create({
        ...data,
        tenant: { connect: { id: tenantId } },
    });
  }
}
