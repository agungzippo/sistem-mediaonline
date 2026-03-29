import { MenusService } from './menus.service';
import { CreateMenuDto, UpdateMenuDto } from './dto/menu.dto';
export declare class MenusController {
    private readonly menusService;
    constructor(menusService: MenusService);
    create(req: any, createMenuDto: CreateMenuDto): Promise<{
        id: string;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        tenantId: string;
        items: import("@prisma/client/runtime/library").JsonValue;
    }>;
    findAll(req: any): Promise<{
        id: string;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        tenantId: string;
        items: import("@prisma/client/runtime/library").JsonValue;
    }[]>;
    findOne(req: any, name: string): Promise<{
        id: string;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        tenantId: string;
        items: import("@prisma/client/runtime/library").JsonValue;
    }>;
    update(req: any, id: string, updateMenuDto: UpdateMenuDto): Promise<{
        id: string;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        tenantId: string;
        items: import("@prisma/client/runtime/library").JsonValue;
    }>;
    remove(req: any, id: string): Promise<{
        id: string;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        tenantId: string;
        items: import("@prisma/client/runtime/library").JsonValue;
    }>;
}
