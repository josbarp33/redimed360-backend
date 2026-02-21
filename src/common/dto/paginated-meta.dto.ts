import { ApiProperty } from '@nestjs/swagger';

/**
 * Metadatos de paginación. Usado en listados paginados (doctors, payments, search, etc.).
 */
export class PaginatedMetaDto {
  @ApiProperty({ example: 1, description: 'Página actual' })
  page: number;

  @ApiProperty({ example: 20, description: 'Registros por página' })
  limit: number;

  @ApiProperty({ example: 150, description: 'Total de registros' })
  total: number;

  @ApiProperty({ example: 8, description: 'Total de páginas', required: false })
  totalPages?: number;
}
