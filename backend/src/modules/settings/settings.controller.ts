import { Controller, Get, Body, Patch, UseGuards, Request } from '@nestjs/common';
import { SettingsService } from './settings.service';
import { UpdateSettingsDto } from './dto/settings.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { UserRole } from '@prisma/client';

@Controller('settings')
@UseGuards(JwtAuthGuard, RolesGuard)
export class SettingsController {
  constructor(private readonly settingsService: SettingsService) {}

  @Get()
  @Roles(UserRole.SUPER_ADMIN, UserRole.TENANT_ADMIN)
  getSettings(@Request() req: any) {
      const tenantId = req.tenant?.id;
      return this.settingsService.getSettings(tenantId);
  }

  @Patch()
  @Roles(UserRole.SUPER_ADMIN, UserRole.TENANT_ADMIN)
  updateSettings(@Request() req: any, @Body() updateSettingsDto: UpdateSettingsDto) {
      const tenantId = req.tenant?.id;
    return this.settingsService.updateSettings(tenantId, updateSettingsDto);
  }
}
