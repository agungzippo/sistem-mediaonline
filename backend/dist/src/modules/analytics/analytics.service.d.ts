import { PrismaService } from '../../prisma/prisma.service';
export declare class AnalyticsService {
    private prisma;
    constructor(prisma: PrismaService);
    getDashboardStats(tenantId: string): Promise<{
        overview: {
            totalArticles: number;
            totalViews: number;
            totalUsers: number;
            totalCategories: number;
        };
        popularArticles: {
            slug: string;
            title: string;
            viewCount: number;
        }[];
    }>;
}
