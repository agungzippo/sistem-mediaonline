import { Controller, Post, UseInterceptors, UploadedFile, UseGuards, Request, Get, BadRequestException } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { MediaService } from './media.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { UserRole } from '@prisma/client';

@Controller('media')
@UseGuards(JwtAuthGuard, RolesGuard)
export class MediaController {
  constructor(private readonly mediaService: MediaService) {}

  @Post('upload')
  @Roles(UserRole.SUPER_ADMIN, UserRole.TENANT_ADMIN, UserRole.EDITOR)
  @UseInterceptors(FileInterceptor('file'))
  async uploadFile(@Request() req: any, @UploadedFile() file: Express.Multer.File) {
    if (!file) {
        throw new BadRequestException('File is required');
    }
    const tenantId = req.tenant?.id;
    return this.mediaService.create(file, tenantId);
  }

  @Get()
  async findAll(@Request() req: any) {
    const tenantId = req.tenant?.id;
    return this.mediaService.findAll(tenantId);
  }
}
