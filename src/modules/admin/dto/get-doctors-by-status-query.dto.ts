import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsEnum, IsOptional, IsString, Min, Max, IsInt } from 'class-validator';
import { Type } from 'class-transformer';
import { DoctorVerificationStatus } from 'src/common/enums/doctor-verification-status.enum';

export class GetDoctorsByStatusQueryDto {
  @ApiProperty({ enum: DoctorVerificationStatus, description: 'PENDING | APPROVED | REJECTED' })
  @IsEnum(DoctorVerificationStatus)
  status: DoctorVerificationStatus;

  @ApiPropertyOptional({ example: 'Juan', description: 'Filtrar por nombre (parcial, case-insensitive)' })
  @IsOptional()
  @IsString()
  name?: string;

  @ApiPropertyOptional({ example: 1, default: 1, minimum: 1, description: 'Página' })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  page?: number;

  @ApiPropertyOptional({ example: 20, default: 20, minimum: 1, maximum: 50, description: 'Registros por página' })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(50)
  limit?: number;
}
