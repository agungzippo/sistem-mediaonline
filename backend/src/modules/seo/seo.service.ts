import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class SeoService {
  constructor(private prisma: PrismaService) {}

  async generateSitemap(tenantId: string, hostname: string) {
    const baseUrl = `https://${hostname}`; 
    
    // Fetch all content
    const [articles, pages, categories] = await Promise.all([
        this.prisma.article.findMany({ where: { tenantId, published: true } }),
        this.prisma.page.findMany({ where: { tenantId, published: true } }),
        this.prisma.category.findMany({ where: { tenantId } })
    ]);

    let xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`;

    // Static Home
    xml += `
  <url>
    <loc>${baseUrl}/</loc>
    <changefreq>daily</changefreq>
    <priority>1.0</priority>
  </url>`;

    // Articles
    articles.forEach(article => {
        xml += `
  <url>
    <loc>${baseUrl}/read/${article.slug}</loc>
    <lastmod>${article.updatedAt.toISOString()}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>`;
    });

    // Pages
    pages.forEach(page => {
        xml += `
  <url>
    <loc>${baseUrl}/p/${page.slug}</loc>
    <lastmod>${page.updatedAt.toISOString()}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.6</priority>
  </url>`;
    });

    // Categories
    categories.forEach(cat => {
         xml += `
  <url>
    <loc>${baseUrl}/c/${cat.slug}</loc>
    <changefreq>weekly</changefreq>
    <priority>0.7</priority>
  </url>`;
    });

    xml += `
</urlset>`;

    return xml;
  }
}
