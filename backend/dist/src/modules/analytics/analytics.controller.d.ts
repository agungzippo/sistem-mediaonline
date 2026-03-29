import { AnalyticsService } from './analytics.service';
export declare class AnalyticsController {
    private readonly analyticsService;
    constructor(analyticsService: AnalyticsService);
    getDashboard(req: any): Promise<{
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
