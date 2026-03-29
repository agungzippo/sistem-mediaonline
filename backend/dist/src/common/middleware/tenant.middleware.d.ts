import { NestMiddleware } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';
import { TenantsService } from '../../modules/tenants/tenants.service';
declare global {
    namespace Express {
        interface Request {
            tenant?: any;
        }
    }
}
export declare class TenantMiddleware implements NestMiddleware {
    private tenantsService;
    constructor(tenantsService: TenantsService);
    use(req: Request, res: Response, next: NextFunction): Promise<void>;
}
