import { Controller, Get, Request } from '@nestjs/common';

@Controller('tenants')
export class TenantsController {
  @Get('current')
  getCurrentTenant(@Request() req: any) {
    return req.tenant;
  }
}
