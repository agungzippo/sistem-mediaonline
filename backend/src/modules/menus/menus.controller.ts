import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Request } from '@nestjs/common';
import { MenusService } from './menus.service';
import { CreateMenuDto, UpdateMenuDto } from './dto/menu.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { UserRole } from '@prisma/client';

@Controller('menus')
export class MenusController {
  constructor(private readonly menusService: MenusService) {}

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Post()
  @Roles(UserRole.SUPER_ADMIN, UserRole.TENANT_ADMIN)
  create(@Request() req: any, @Body() createMenuDto: CreateMenuDto) {
    const tenantId = req.tenant?.id;
    return this.menusService.create(createMenuDto, tenantId);
  }

  // Public access logic
  @Get()
  findAll(@Request() req: any) {
    const tenantId = req.tenant?.id;
    return this.menusService.findAll(tenantId);
  }

  @Get(':name')
  findOne(@Request() req: any, @Param('name') name: string) {
    const tenantId = req.tenant?.id;
    return this.menusService.findOne(name, tenantId);
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Patch(':id')
  @Roles(UserRole.SUPER_ADMIN, UserRole.TENANT_ADMIN)
  update(@Request() req: any, @Param('id') id: string, @Body() updateMenuDto: UpdateMenuDto) {
      const tenantId = req.tenant?.id;
    return this.menusService.update(id, updateMenuDto, tenantId);
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Delete(':id')
  @Roles(UserRole.SUPER_ADMIN, UserRole.TENANT_ADMIN)
  remove(@Request() req: any, @Param('id') id: string) {
     const tenantId = req.tenant?.id;
    return this.menusService.remove(id, tenantId);
  }
}
