import { PrismaService } from '../../prisma/prisma.service';
import { UpdateSettingsDto } from './dto/settings.dto';
export declare class SettingsService {
    private prisma;
    constructor(prisma: PrismaService);
    getSettings(tenantId: string): Promise<{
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
    }>;
    updateSettings(tenantId: string, data: UpdateSettingsDto): Promise<{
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
    }>;
}
