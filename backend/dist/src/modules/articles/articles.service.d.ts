import { PrismaService } from '../../prisma/prisma.service';
import { CreateArticleDto, UpdateArticleDto } from './dto/article.dto';
export declare class ArticlesService {
    private prisma;
    constructor(prisma: PrismaService);
    private generateUniqueSlug;
    create(data: CreateArticleDto, authorId: string, tenantId: string): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        tenantId: string;
        slug: string;
        title: string;
        content: string;
        excerpt: string | null;
        thumbnail: string | null;
        published: boolean;
        metaTitle: string | null;
        metaDescription: string | null;
        categoryId: string | null;
        viewCount: number;
        authorId: string;
    }>;
    findAll(tenantId: string, page?: number, limit?: number, published?: boolean, categorySlug?: string): Promise<{
        data: ({
            category: {
                id: string;
                name: string;
                slug: string;
            } | null;
            author: {
                id: string;
                email: string;
                fullName: string | null;
            };
        } & {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            tenantId: string;
            slug: string;
            title: string;
            content: string;
            excerpt: string | null;
            thumbnail: string | null;
            published: boolean;
            metaTitle: string | null;
            metaDescription: string | null;
            categoryId: string | null;
            viewCount: number;
            authorId: string;
        })[];
        meta: {
            total: number;
            page: number;
            limit: number;
            totalPages: number;
        };
    }>;
    findOne(slug: string, tenantId: string): Promise<{
        category: {
            id: string;
            name: string;
            createdAt: Date;
            updatedAt: Date;
            tenantId: string;
            slug: string;
            parentId: string | null;
        } | null;
        author: {
            id: string;
            fullName: string | null;
        };
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        tenantId: string;
        slug: string;
        title: string;
        content: string;
        excerpt: string | null;
        thumbnail: string | null;
        published: boolean;
        metaTitle: string | null;
        metaDescription: string | null;
        categoryId: string | null;
        viewCount: number;
        authorId: string;
    }>;
    findById(id: string, tenantId: string): Promise<{
        category: {
            id: string;
            name: string;
            createdAt: Date;
            updatedAt: Date;
            tenantId: string;
            slug: string;
            parentId: string | null;
        } | null;
        author: {
            id: string;
            fullName: string | null;
        };
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        tenantId: string;
        slug: string;
        title: string;
        content: string;
        excerpt: string | null;
        thumbnail: string | null;
        published: boolean;
        metaTitle: string | null;
        metaDescription: string | null;
        categoryId: string | null;
        viewCount: number;
        authorId: string;
    }>;
    update(id: string, data: UpdateArticleDto, tenantId: string): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        tenantId: string;
        slug: string;
        title: string;
        content: string;
        excerpt: string | null;
        thumbnail: string | null;
        published: boolean;
        metaTitle: string | null;
        metaDescription: string | null;
        categoryId: string | null;
        viewCount: number;
        authorId: string;
    }>;
    remove(id: string, tenantId: string): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        tenantId: string;
        slug: string;
        title: string;
        content: string;
        excerpt: string | null;
        thumbnail: string | null;
        published: boolean;
        metaTitle: string | null;
        metaDescription: string | null;
        categoryId: string | null;
        viewCount: number;
        authorId: string;
    }>;
}
