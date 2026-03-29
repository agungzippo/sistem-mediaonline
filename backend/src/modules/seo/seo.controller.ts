import { Controller, Get, Header, Request } from '@nestjs/common';
import { SeoService } from './seo.service';

@Controller('seo')
export class SeoController {
  constructor(private readonly seoService: SeoService) {}

  @Get('sitemap.xml')
  @Header('Content-Type', 'text/xml')
  async getSitemap(@Request() req: any) {
    const tenantId = req.tenant?.id;
    const hostname = req.headers.host;
    if (!tenantId) throw new Error('Tenant context missing');
    
    return this.seoService.generateSitemap(tenantId, hostname);
  }
}
