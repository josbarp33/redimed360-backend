import { ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsOptional,
  IsString,
  IsNumber,
  Min,
  Max,
} from 'class-validator';
import { Type } from 'class-transformer';

export class SearchDoctorDto {
  @ApiPropertyOptional({ example: 'Cardiología', description: 'Filtrar por especialidad' })
  @IsOptional()
  @IsString()
  specialty?: string;

  @ApiPropertyOptional({ example: 4.6097, description: 'Latitud para búsqueda por proximidad' })
  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  latitude?: number;

  @ApiPropertyOptional({ example: -74.0817, description: 'Longitud para búsqueda por proximidad' })
  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  longitude?: number;

  @ApiPropertyOptional({ example: 10, default: 10, description: 'Radio en km (mín. 1)' })
  @IsOptional()
  @Type(() => Number)
  @Min(1)
  radiusKm?: number = 10;

  @ApiPropertyOptional({ example: 4, minimum: 0, maximum: 5, description: 'Rating mínimo (0-5)' })
  @IsOptional()
  @Type(() => Number)
  @Min(0)
  @Max(5)
  minRating?: number;

  @ApiPropertyOptional({ example: 1, default: 1, minimum: 1, description: 'Página' })
  @IsOptional()
  @Type(() => Number)
  @Min(1)
  page?: number = 1;

  @ApiPropertyOptional({ example: 10, default: 10, minimum: 1, maximum: 50, description: 'Resultados por página' })
  @IsOptional()
  @Type(() => Number)
  @Min(1)
  @Max(50)
  limit?: number = 10;
}
