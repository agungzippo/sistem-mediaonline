import { UsersService } from '../users/users.service';
import { JwtService } from '@nestjs/jwt';
export declare class AuthService {
    private usersService;
    private jwtService;
    constructor(usersService: UsersService, jwtService: JwtService);
    validateUser(email: string, pass: string, tenantId: string): Promise<any>;
    login(user: any): Promise<{
        access_token: string;
    }>;
    register(data: any, tenantId: string): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        email: string;
        password: string;
        fullName: string | null;
        role: import(".prisma/client").$Enums.UserRole;
        tenantId: string;
    }>;
}
