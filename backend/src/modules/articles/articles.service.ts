import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateArticleDto, UpdateArticleDto } from './dto/article.dto';
import defaultSlugify from 'slugify';

@Injectable()
export class ArticlesService {
  constructor(private prisma: PrismaService) {}

  private async generateUniqueSlug(title: string, tenantId: string): Promise<string> {
    const baseSlug = defaultSlugify(title, { lower: true, strict: true });
    let slug = baseSlug;
    let count = 1;

    while (await this.prisma.article.findUnique({ where: { slug_tenantId: { slug, tenantId } } })) {
      slug = `${baseSlug}-${count}`;
      count++;
    }

    return slug;
  }

  async create(data: CreateArticleDto, authorId: string, tenantId: string) {
    const slug = await this.generateUniqueSlug(data.title, tenantId);
    
    // Verify Category if provided
    if (data.categoryId) {
        const category = await this.prisma.category.findFirst({ where: { id: data.categoryId, tenantId } });
        if (!category) throw new NotFoundException('Category not found');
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

  async findAll(tenantId: string, page = 1, limit = 10, published?: boolean, categorySlug?: string) {
    const skip = (page - 1) * limit;
    const whereClause: any = { tenantId };
    
    if (published !== undefined) {
        whereClause.published = published;
    }

    if (categorySlug) {
        const category = await this.prisma.category.findFirst({
            where: { slug: categorySlug, tenantId }
        });
        if (category) {
            whereClause.categoryId = category.id;
        } else {
             // If category slug not found, maybe return empty?
             // Or throw? For list filtering, returning empty is safer.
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

  async findOne(slug: string, tenantId: string) {
    const article = await this.prisma.article.findUnique({
      where: { slug_tenantId: { slug, tenantId } },
      include: {
          author: { select: { id: true, fullName: true } },
          category: true
      }
    });
    if (!article) throw new NotFoundException('Article not found');
    
    // Increment view count async (optional)
    await this.prisma.article.update({
        where: { id: article.id },
        data: { viewCount: { increment: 1 } }
    });

    return article;
  }

  async findById(id: string, tenantId: string) {
    const article = await this.prisma.article.findFirst({
      where: { id, tenantId },
      include: {
          author: { select: { id: true, fullName: true } },
          category: true
      }
    });
    if (!article) throw new NotFoundException('Article not found');
    return article;
  }

  async update(id: string, data: UpdateArticleDto, tenantId: string) {
    const article = await this.prisma.article.findFirst({ where: { id, tenantId } });
    if (!article) throw new NotFoundException('Article not found');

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

  async remove(id: string, tenantId: string) {
    const article = await this.prisma.article.findFirst({ where: { id, tenantId } });
    if (!article) throw new NotFoundException('Article not found');

    return this.prisma.article.delete({ where: { id } });
  }
}
