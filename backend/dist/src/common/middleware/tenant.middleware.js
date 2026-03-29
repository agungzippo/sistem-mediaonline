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
exports.TenantMiddleware = void 0;
const common_1 = require("@nestjs/common");
const tenants_service_1 = require("../../modules/tenants/tenants.service");
let TenantMiddleware = class TenantMiddleware {
    tenantsService;
    constructor(tenantsService) {
        this.tenantsService = tenantsService;
    }
    async use(req, res, next) {
        const host = req.headers['x-client-host'] || req.headers.host;
        const tenantIdHeader = req.headers['x-tenant-id'];
        if (!host) {
            throw new common_1.NotFoundException('Host header missing');
        }
        const hostname = host.split(':')[0];
        const tenant = await this.tenantsService.resolveTenant(hostname, tenantIdHeader);
        if (!tenant) {
            throw new common_1.NotFoundException(`Tenant not found for host: ${hostname}`);
        }
        req.tenant = tenant;
        next();
    }
};
exports.TenantMiddleware = TenantMiddleware;
exports.TenantMiddleware = TenantMiddleware = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [tenants_service_1.TenantsService])
], TenantMiddleware);
//# sourceMappingURL=tenant.middleware.js.map