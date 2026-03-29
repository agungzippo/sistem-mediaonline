import { IsOptional, IsString } from 'class-validator';

export class UpdateSettingsDto {
  @IsOptional()
  @IsString()
  name?: string;

  @IsOptional()
  @IsString()
  description?: string;
  
  // Can add specific theme/config fields later
  // For now we map these to Tenant model fields or a JSON config field
}
