import { Injectable, NestMiddleware, NotFoundException } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';
import { TenantsService } from '../../modules/tenants/tenants.service';

// Extend Request interface to include tenant
declare global {
  namespace Express {
    interface Request {
      tenant?: any;
    }
  }
}

@Injectable()
export class TenantMiddleware implements NestMiddleware {
  constructor(private tenantsService: TenantsService) {}

  async use(req: Request, res: Response, next: NextFunction) {
    const host = (req.headers['x-client-host'] as string) || req.headers.host; // Prioritize client host header
    const tenantIdHeader = req.headers['x-tenant-id'] as string;

    if (!host) {
        throw new NotFoundException('Host header missing');
    }

    // Clean host (remove port)
    const hostname = host.split(':')[0];

    const tenant = await this.tenantsService.resolveTenant(hostname, tenantIdHeader);

    if (!tenant) {
      throw new NotFoundException(`Tenant not found for host: ${hostname}`);
    }

    req.tenant = tenant;
    next();
  }
}
