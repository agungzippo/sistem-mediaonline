import { SettingsService } from './settings.service';
import { UpdateSettingsDto } from './dto/settings.dto';
export declare class SettingsController {
    private readonly settingsService;
    constructor(settingsService: SettingsService);
    getSettings(req: any): Promise<{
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
    updateSettings(req: any, updateSettingsDto: UpdateSettingsDto): Promise<{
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
