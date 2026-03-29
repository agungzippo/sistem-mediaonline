import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Request } from '@nestjs/common';
import { PagesService } from './pages.service';
import { CreatePageDto, UpdatePageDto } from './dto/page.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { UserRole } from '@prisma/client';

@Controller('pages')
export class PagesController {
  constructor(private readonly pagesService: PagesService) {}

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Post()
  @Roles(UserRole.SUPER_ADMIN, UserRole.TENANT_ADMIN, UserRole.EDITOR)
  create(@Request() req: any, @Body() createPageDto: CreatePageDto) {
    const tenantId = req.tenant?.id;
    return this.pagesService.create(createPageDto, tenantId);
  }

  // Public access
  @Get()
  findAll(@Request() req: any) {
    const tenantId = req.tenant?.id;
    return this.pagesService.findAll(tenantId);
  }

  // Public access
  @Get(':slug')
  findOne(@Request() req: any, @Param('slug') slug: string) {
    const tenantId = req.tenant?.id;
    return this.pagesService.findOne(slug, tenantId);
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Patch(':id')
  @Roles(UserRole.SUPER_ADMIN, UserRole.TENANT_ADMIN, UserRole.EDITOR)
  update(@Request() req: any, @Param('id') id: string, @Body() updatePageDto: UpdatePageDto) {
      const tenantId = req.tenant?.id;
    return this.pagesService.update(id, updatePageDto, tenantId);
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Delete(':id')
  @Roles(UserRole.SUPER_ADMIN, UserRole.TENANT_ADMIN)
  remove(@Request() req: any, @Param('id') id: string) {
    const tenantId = req.tenant?.id;
    return this.pagesService.remove(id, tenantId);
  }
}
