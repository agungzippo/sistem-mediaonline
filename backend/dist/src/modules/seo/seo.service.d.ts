import { PrismaService } from '../../prisma/prisma.service';
export declare class SeoService {
    private prisma;
    constructor(prisma: PrismaService);
    generateSitemap(tenantId: string, hostname: string): Promise<string>;
}
