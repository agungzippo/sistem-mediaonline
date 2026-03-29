"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TenantsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../prisma/prisma.service");
let TenantsService = class TenantsService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async findBySubdomain(subdomain) {
        const tenant = await this.prisma.tenant.findUnique({
            where: { subdomain },
        });
        if (!tenant)
            return null;
        return tenant;
    }
    async findByCustomDomain(customDomain) {
        const tenant = await this.prisma.tenant.findUnique({
            where: { customDomain },
        });
        if (!tenant)
            return null;
        return tenant;
    }
    async findById(id) {
        return this.prisma.tenant.findUnique({ where: { id } });
    }
    async resolveTenant(host, headerId) {
        if (headerId) {
            const tenant = await this.findById(headerId);
            if (tenant)
                return tenant;
        }
        const customTenant = await this.findByCustomDomain(host);
        if (customTenant)
            return customTenant;
        const baseDomain = process.env.BASE_DOMAIN || 'localhost';
        if (host.endsWith(baseDomain)) {
            const subdomain = host.replace(`.${baseDomain}`, '');
            if (subdomain !== host) {
                const subTenant = await this.findBySubdomain(subdomain);
                if (subTenant)
                    return subTenant;
            }
        }
        return null;
    }
};
exports.TenantsService = TenantsService;
exports.TenantsService = TenantsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], TenantsService);
//# sourceMappingURL=tenants.service.js.map