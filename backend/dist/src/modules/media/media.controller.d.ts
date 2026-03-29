import { MediaService } from './media.service';
export declare class MediaController {
    private readonly mediaService;
    constructor(mediaService: MediaService);
    uploadFile(req: any, file: Express.Multer.File): Promise<{
        id: string;
        createdAt: Date;
        tenantId: string;
        filename: string;
        path: string;
        mimetype: string;
        size: number;
    }>;
    findAll(req: any): Promise<{
        id: string;
        createdAt: Date;
        tenantId: string;
        filename: string;
        path: string;
        mimetype: string;
        size: number;
    }[]>;
}
