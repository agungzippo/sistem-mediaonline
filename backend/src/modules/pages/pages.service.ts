import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreatePageDto, UpdatePageDto } from './dto/page.dto';

@Injectable()
export class PagesService {
  constructor(private prisma: PrismaService) {}

  async create(data: CreatePageDto, tenantId: string) {
    // Check if slug exists
    const exists = await this.prisma.page.findFirst({
        where: { slug: data.slug, tenantId }
    });
    if (exists) {
        throw new Error('Slug already exists');
    }

    return this.prisma.page.create({
      data: {
        ...data,
        tenantId,
      },
    });
  }

  async findAll(tenantId: string) {
    return this.prisma.page.findMany({
      where: { tenantId },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(slug: string, tenantId: string) {
    const page = await this.prisma.page.findFirst({
      where: { slug, tenantId },
    });
    if (!page) throw new NotFoundException('Page not found');
    return page;
  }

  async update(id: string, data: UpdatePageDto, tenantId: string) {
    const page = await this.prisma.page.findFirst({ where: { id, tenantId } });
    if (!page) throw new NotFoundException('Page not found');

    return this.prisma.page.update({
      where: { id },
      data,
    });
  }

  async remove(id: string, tenantId: string) {
     const page = await this.prisma.page.findFirst({ where: { id, tenantId } });
    if (!page) throw new NotFoundException('Page not found');
    return this.prisma.page.delete({ where: { id } });
  }
}
