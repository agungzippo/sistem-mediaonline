import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class AnalyticsService {
  constructor(private prisma: PrismaService) {}

  async getDashboardStats(tenantId: string) {
    const [totalArticles, totalViews, totalUsers, totalCategories] = await Promise.all([
        this.prisma.article.count({ where: { tenantId } }),
        this.prisma.article.aggregate({
            _sum: { viewCount: true },
            where: { tenantId }
        }),
        this.prisma.user.count({ where: { tenantId } }),
        this.prisma.category.count({ where: { tenantId } })
    ]);

    // Popular Articles
    const popularArticles = await this.prisma.article.findMany({
        where: { tenantId, published: true },
        orderBy: { viewCount: 'desc' },
        take: 5,
        select: { title: true, viewCount: true, slug: true }
    });

    return {
        overview: {
            totalArticles,
            totalViews: totalViews._sum.viewCount || 0,
            totalUsers,
            totalCategories
        },
        popularArticles
    };
  }
}
