import { AuthService } from './auth.service';
import { LoginDto, RegisterDto } from './dto/auth.dto';
export declare class AuthController {
    private authService;
    constructor(authService: AuthService);
    login(req: any, body: LoginDto): Promise<{
        access_token: string;
    }>;
    register(req: any, body: RegisterDto): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        email: string;
        password: string;
        fullName: string | null;
        role: import(".prisma/client").$Enums.UserRole;
        tenantId: string;
    }>;
    getProfile(req: any): any;
}
