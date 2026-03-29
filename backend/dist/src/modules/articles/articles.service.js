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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ArticlesService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../prisma/prisma.service");
const slugify_1 = __importDefault(require("slugify"));
let ArticlesService = class ArticlesService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async generateUniqueSlug(title, tenantId) {
        const baseSlug = (0, slugify_1.default)(title, { lower: true, strict: true });
        let slug = baseSlug;
        let count = 1;
        while (await this.prisma.article.findUnique({ where: { slug_tenantId: { slug, tenantId } } })) {
            slug = `${baseSlug}-${count}`;
            count++;
        }
        return slug;
    }
    async create(data, authorId, tenantId) {
        const slug = await this.generateUniqueSlug(data.title, tenantId);
        if (data.categoryId) {
            const category = await this.prisma.category.findFirst({ where: { id: data.categoryId, tenantId } });
            if (!category)
                throw new common_1.NotFoundException('Category not found');
        }
        return this.prisma.article.create({
            data: {
                ...data,
                slug,
                authorId,
                tenantId,
            },
        });
    }
    async findAll(tenantId, page = 1, limit = 10, published, categorySlug) {
        const skip = (page - 1) * limit;
        const whereClause = { tenantId };
        if (published !== undefined) {
            whereClause.published = published;
        }
        if (categorySlug) {
            const category = await this.prisma.category.findFirst({
                where: { slug: categorySlug, tenantId }
            });
            if (category) {
                whereClause.categoryId = category.id;
            }
            else {
                return { data: [], meta: { total: 0, page, limit, totalPages: 0 } };
            }
        }
        const [total, data] = await Promise.all([
            this.prisma.article.count({ where: whereClause }),
            this.prisma.article.findMany({
                where: whereClause,
                skip,
                take: Number(limit),
                orderBy: { createdAt: 'desc' },
                include: {
                    author: { select: { id: true, fullName: true, email: true } },
                    category: { select: { id: true, name: true, slug: true } }
                }
            })
        ]);
        return {
            data,
            meta: {
                total,
                page: Number(page),
                limit: Number(limit),
                totalPages: Math.ceil(total / limit)
            }
        };
    }
    async findOne(slug, tenantId) {
        const article = await this.prisma.article.findUnique({
            where: { slug_tenantId: { slug, tenantId } },
            include: {
                author: { select: { id: true, fullName: true } },
                category: true
            }
        });
        if (!article)
            throw new common_1.NotFoundException('Article not found');
        await this.prisma.article.update({
            where: { id: article.id },
            data: { viewCount: { increment: 1 } }
        });
        return article;
    }
    async findById(id, tenantId) {
        const article = await this.prisma.article.findFirst({
            where: { id, tenantId },
            include: {
                author: { select: { id: true, fullName: true } },
                category: true
            }
        });
        if (!article)
            throw new common_1.NotFoundException('Article not found');
        return article;
    }
    async update(id, data, tenantId) {
        const article = await this.prisma.article.findFirst({ where: { id, tenantId } });
        if (!article)
            throw new common_1.NotFoundException('Article not found');
        let slug = article.slug;
        if (data.title && data.title !== article.title) {
            slug = await this.generateUniqueSlug(data.title, tenantId);
        }
        return this.prisma.article.update({
            where: { id },
            data: {
                ...data,
                slug
            },
        });
    }
    async remove(id, tenantId) {
        const article = await this.prisma.article.findFirst({ where: { id, tenantId } });
        if (!article)
            throw new common_1.NotFoundException('Article not found');
        return this.prisma.article.delete({ where: { id } });
    }
};
exports.ArticlesService = ArticlesService;
exports.ArticlesService = ArticlesService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], ArticlesService);
//# sourceMappingURL=articles.service.js.map