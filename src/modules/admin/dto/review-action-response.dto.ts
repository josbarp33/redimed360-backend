import { ApiPropertyOptional } from '@nestjs/swagger';

/**
 * Respuesta de PATCH /admin/reviews/:id/approve y PATCH /admin/reviews/:id/reject.
 * Normalmente { success: true }. Si la reseña ya estaba aprobada: { message: '...' }.
 */
export class ReviewActionResponseDto {
  @ApiPropertyOptional({ example: true })
  success?: boolean;

  @ApiPropertyOptional({ example: 'Review ya estaba aprobada' })
  message?: string;
}
