import { PrismaService } from '../../prisma/prisma.service';
export declare class MediaService {
    private prisma;
    constructor(prisma: PrismaService);
    create(file: Express.Multer.File, tenantId: string): Promise<{
        id: string;
        createdAt: Date;
        tenantId: string;
        filename: string;
        path: string;
        mimetype: string;
        size: number;
    }>;
    findAll(tenantId: string): Promise<{
        id: string;
        createdAt: Date;
        tenantId: string;
        filename: string;
        path: string;
        mimetype: string;
        size: number;
    }[]>;
}
