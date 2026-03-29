import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class TenantsService {
  constructor(private prisma: PrismaService) {}

  async findBySubdomain(subdomain: string) {
    const tenant = await this.prisma.tenant.findUnique({
      where: { subdomain },
    });
    if (!tenant) return null;
    return tenant;
  }

  async findByCustomDomain(customDomain: string) {
     const tenant = await this.prisma.tenant.findUnique({
      where: { customDomain },
    });
    if (!tenant) return null;
    return tenant;
  }

  async findById(id: string) {
    return this.prisma.tenant.findUnique({ where: { id } });
  }

  // Helper to resolve tenant
  async resolveTenant(host: string, headerId?: string) {
    // 1. Try Header
    if (headerId) {
      const tenant = await this.findById(headerId);
      if (tenant) return tenant;
    }

    // 2. Try Custom Domain
    const customTenant = await this.findByCustomDomain(host);
    if (customTenant) return customTenant;

    // 3. Try Subdomain (assuming format: subdomain.platform.com)
    // You needs to know the BASE_DOMAIN from env.
    const baseDomain = process.env.BASE_DOMAIN || 'localhost'; 
    if (host.endsWith(baseDomain)) {
      const subdomain = host.replace(`.${baseDomain}`, '');
      if (subdomain !== host) { // Ensure it's not just the base domain
         const subTenant = await this.findBySubdomain(subdomain);
         if (subTenant) return subTenant;
      }
    }

    return null;
  }
}
