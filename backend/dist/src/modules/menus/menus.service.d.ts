import { PrismaService } from '../../prisma/prisma.service';
import { CreateMenuDto, UpdateMenuDto } from './dto/menu.dto';
export declare class MenusService {
    private prisma;
    constructor(prisma: PrismaService);
    create(data: CreateMenuDto, tenantId: string): Promise<{
        id: string;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        tenantId: string;
        items: import("@prisma/client/runtime/library").JsonValue;
    }>;
    findAll(tenantId: string): Promise<{
        id: string;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        tenantId: string;
        items: import("@prisma/client/runtime/library").JsonValue;
    }[]>;
    findOne(name: string, tenantId: string): Promise<{
        id: string;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        tenantId: string;
        items: import("@prisma/client/runtime/library").JsonValue;
    }>;
    update(id: string, data: UpdateMenuDto, tenantId: string): Promise<{
        id: string;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        tenantId: string;
        items: import("@prisma/client/runtime/library").JsonValue;
    }>;
    remove(id: string, tenantId: string): Promise<{
        id: string;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        tenantId: string;
        items: import("@prisma/client/runtime/library").JsonValue;
    }>;
}
