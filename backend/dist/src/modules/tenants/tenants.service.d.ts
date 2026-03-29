import { PrismaService } from '../../prisma/prisma.service';
export declare class TenantsService {
    private prisma;
    constructor(prisma: PrismaService);
    findBySubdomain(subdomain: string): Promise<{
        id: string;
        subdomain: string;
        customDomain: string | null;
        name: string;
        logo: string | null;
        favicon: string | null;
        brandColor: string | null;
        status: import(".prisma/client").$Enums.TenantStatus;
        config: import("@prisma/client/runtime/library").JsonValue | null;
        createdAt: Date;
        updatedAt: Date;
    } | null>;
    findByCustomDomain(customDomain: string): Promise<{
        id: string;
        subdomain: string;
        customDomain: string | null;
        name: string;
        logo: string | null;
        favicon: string | null;
        brandColor: string | null;
        status: import(".prisma/client").$Enums.TenantStatus;
        config: import("@prisma/client/runtime/library").JsonValue | null;
        createdAt: Date;
        updatedAt: Date;
    } | null>;
    findById(id: string): Promise<{
        id: string;
        subdomain: string;
        customDomain: string | null;
        name: string;
        logo: string | null;
        favicon: string | null;
        brandColor: string | null;
        status: import(".prisma/client").$Enums.TenantStatus;
        config: import("@prisma/client/runtime/library").JsonValue | null;
        createdAt: Date;
        updatedAt: Date;
    } | null>;
    resolveTenant(host: string, headerId?: string): Promise<{
        id: string;
        subdomain: string;
        customDomain: string | null;
        name: string;
        logo: string | null;
        favicon: string | null;
        brandColor: string | null;
        status: import(".prisma/client").$Enums.TenantStatus;
        config: import("@prisma/client/runtime/library").JsonValue | null;
        createdAt: Date;
        updatedAt: Date;
    } | null>;
}
