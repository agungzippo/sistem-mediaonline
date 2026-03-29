import { ArticlesService } from './articles.service';
import { CreateArticleDto, UpdateArticleDto } from './dto/article.dto';
export declare class ArticlesController {
    private readonly articlesService;
    constructor(articlesService: ArticlesService);
    create(req: any, createArticleDto: CreateArticleDto): Promise<{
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
    findAll(req: any, page?: number, limit?: number, categorySlug?: string): Promise<{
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
    findOne(req: any, slug: string): Promise<{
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
    update(req: any, id: string, updateArticleDto: UpdateArticleDto): Promise<{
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
    remove(req: any, id: string): Promise<{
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
