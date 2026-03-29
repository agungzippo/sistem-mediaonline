import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateMenuDto, UpdateMenuDto } from './dto/menu.dto';

@Injectable()
export class MenusService {
  constructor(private prisma: PrismaService) {}

  async create(data: CreateMenuDto, tenantId: string) {
    return this.prisma.menu.create({
      data: {
        ...data,
        tenantId,
      },
    });
  }

  async findAll(tenantId: string) {
    return this.prisma.menu.findMany({
      where: { tenantId },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(name: string, tenantId: string) {
    // Find by name for frontend retrieval (e.g., 'primary', 'footer')
    const menu = await this.prisma.menu.findUnique({
      where: { name_tenantId: { name, tenantId } },
    });
     // Not finding a menu shouldn't crash if optional, but let's 404 access
    if (!menu) throw new NotFoundException('Menu not found');
    return menu;
  }

  async update(id: string, data: UpdateMenuDto, tenantId: string) {
    const menu = await this.prisma.menu.findFirst({ where: { id, tenantId } });
    if (!menu) throw new NotFoundException('Menu not found');

    return this.prisma.menu.update({
      where: { id },
      data,
    });
  }

  async remove(id: string, tenantId: string) {
    const menu = await this.prisma.menu.findFirst({ where: { id, tenantId } });
    if (!menu) throw new NotFoundException('Menu not found');
    return this.prisma.menu.delete({ where: { id } });
  }
}
