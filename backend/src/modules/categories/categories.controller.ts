import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Request } from '@nestjs/common';
import { CategoriesService } from './categories.service';
import { CreateCategoryDto, UpdateCategoryDto } from './dto/category.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { UserRole } from '@prisma/client';

@Controller('categories')
@UseGuards(JwtAuthGuard, RolesGuard)
export class CategoriesController {
  constructor(private readonly categoriesService: CategoriesService) {}

  @Post()
  @Roles(UserRole.SUPER_ADMIN, UserRole.TENANT_ADMIN, UserRole.EDITOR)
  create(@Request() req: any, @Body() createCategoryDto: CreateCategoryDto) {
    const tenantId = req.tenant?.id;
    return this.categoriesService.create(createCategoryDto, tenantId);
  }

  @Get()
  findAll(@Request() req: any) {
    const tenantId = req.tenant?.id;
    return this.categoriesService.findAll(tenantId);
  }

  @Get(':id')
  findOne(@Request() req: any, @Param('id') id: string) {
    const tenantId = req.tenant?.id;
    return this.categoriesService.findOne(id, tenantId);
  }

  @Patch(':id')
  @Roles(UserRole.SUPER_ADMIN, UserRole.TENANT_ADMIN, UserRole.EDITOR)
  update(@Request() req: any, @Param('id') id: string, @Body() updateCategoryDto: UpdateCategoryDto) {
      const tenantId = req.tenant?.id;
    return this.categoriesService.update(id, updateCategoryDto, tenantId);
  }

  @Delete(':id')
  @Roles(UserRole.SUPER_ADMIN, UserRole.TENANT_ADMIN)
  remove(@Request() req: any, @Param('id') id: string) {
    const tenantId = req.tenant?.id;
    return this.categoriesService.remove(id, tenantId);
  }
}
