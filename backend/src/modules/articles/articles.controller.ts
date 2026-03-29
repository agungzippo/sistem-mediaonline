import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Request, Query } from '@nestjs/common';
import { ArticlesService } from './articles.service';
import { CreateArticleDto, UpdateArticleDto } from './dto/article.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { UserRole } from '@prisma/client';

@Controller('articles')
export class ArticlesController {
  constructor(private readonly articlesService: ArticlesService) {}

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Post()
  @Roles(UserRole.SUPER_ADMIN, UserRole.TENANT_ADMIN, UserRole.EDITOR, UserRole.WRITER)
  create(@Request() req: any, @Body() createArticleDto: CreateArticleDto) {
    const tenantId = req.tenant?.id;
    const authorId = req.user.userId;
    return this.articlesService.create(createArticleDto, authorId, tenantId);
  }

  // Public endpoint for published articles (Tenant resolved by middleware)
  @Get()
  findAll(@Request() req: any, @Query('page') page = 1, @Query('limit') limit = 10, @Query('category') categorySlug?: string) {
    const tenantId = req.tenant?.id;
    return this.articlesService.findAll(tenantId, page, limit, undefined, categorySlug); 
  }

  // Public access to single article by slug
  @Get(':slug')
  async findOne(@Request() req: any, @Param('slug') slug: string) {
    const tenantId = req.tenant?.id;
    // Check if slug is UUID (v4)
    const uuidRegex = /^[0-9a-fA-F]{8}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{12}$/;
    if (uuidRegex.test(slug)) {
        return this.articlesService.findById(slug, tenantId);
    }
    return this.articlesService.findOne(slug, tenantId);
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Patch(':id')
  @Roles(UserRole.SUPER_ADMIN, UserRole.TENANT_ADMIN, UserRole.EDITOR, UserRole.WRITER)
  update(@Request() req: any, @Param('id') id: string, @Body() updateArticleDto: UpdateArticleDto) {
      const tenantId = req.tenant?.id;
    return this.articlesService.update(id, updateArticleDto, tenantId);
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Delete(':id')
  @Roles(UserRole.SUPER_ADMIN, UserRole.TENANT_ADMIN, UserRole.EDITOR)
  remove(@Request() req: any, @Param('id') id: string) {
    const tenantId = req.tenant?.id;
    return this.articlesService.remove(id, tenantId);
  }
}
