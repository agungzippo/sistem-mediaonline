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
exports.PagesService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../prisma/prisma.service");
let PagesService = class PagesService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(data, tenantId) {
        const exists = await this.prisma.page.findFirst({
            where: { slug: data.slug, tenantId }
        });
        if (exists) {
            throw new Error('Slug already exists');
        }
        return this.prisma.page.create({
            data: {
                ...data,
                tenantId,
            },
        });
    }
    async findAll(tenantId) {
        return this.prisma.page.findMany({
            where: { tenantId },
            orderBy: { createdAt: 'desc' },
        });
    }
    async findOne(slug, tenantId) {
        const page = await this.prisma.page.findFirst({
            where: { slug, tenantId },
        });
        if (!page)
            throw new common_1.NotFoundException('Page not found');
        return page;
    }
    async update(id, data, tenantId) {
        const page = await this.prisma.page.findFirst({ where: { id, tenantId } });
        if (!page)
            throw new common_1.NotFoundException('Page not found');
        return this.prisma.page.update({
            where: { id },
            data,
        });
    }
    async remove(id, tenantId) {
        const page = await this.prisma.page.findFirst({ where: { id, tenantId } });
        if (!page)
            throw new common_1.NotFoundException('Page not found');
        return this.prisma.page.delete({ where: { id } });
    }
};
exports.PagesService = PagesService;
exports.PagesService = PagesService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], PagesService);
//# sourceMappingURL=pages.service.js.map