import { ApiProperty } from '@nestjs/swagger';

/**
 * Respuesta de éxito genérica. Usado en approve/reject review, etc.
 */
export class SuccessResponseDto {
  @ApiProperty({ example: true, description: 'Indica que la operación fue exitosa' })
  success: boolean;
}
