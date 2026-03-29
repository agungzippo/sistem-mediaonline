import { PrismaService } from '../../prisma/prisma.service';
import { User, Prisma } from '@prisma/client';
export declare class UsersService {
    private prisma;
    constructor(prisma: PrismaService);
    create(data: Prisma.UserCreateInput): Promise<User>;
    findOne(id: string): Promise<User | null>;
    findByEmail(email: string, tenantId: string): Promise<User | null>;
    findAll(tenantId: string): Promise<User[]>;
    update(id: string, data: Prisma.UserUpdateInput): Promise<User>;
    remove(id: string): Promise<User>;
}
