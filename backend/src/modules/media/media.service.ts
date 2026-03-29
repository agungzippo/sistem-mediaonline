import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class MediaService {
  constructor(private prisma: PrismaService) {}

  async create(file: Express.Multer.File, tenantId: string) {
    // In a real app we would upload to S3 here.
    // Since we are using local storage with Multer, the file is already saved.
    // We just record the metadata.
    
    // Construct public URL (assuming we serve static files from /uploads)
    // The filename might already include tenant prefix if we configured Multer storage correctly.
    const relativePath = `uploads/${tenantId}/${file.filename}`;
    // const publicUrl = `http://localhost:3000/${relativePath}`; // TODO: Use ConfigService for host

    return this.prisma.media.create({
      data: {
        filename: file.filename,
        path: relativePath,
        mimetype: file.mimetype,
        size: file.size,
        tenantId,
      },
    });
  }

  async findAll(tenantId: string) {
    return this.prisma.media.findMany({
      where: { tenantId },
      orderBy: { createdAt: 'desc' },
    });
  }
}
