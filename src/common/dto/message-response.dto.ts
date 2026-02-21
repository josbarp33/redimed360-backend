import { ApiProperty } from '@nestjs/swagger';

/**
 * Respuesta genérica con mensaje. Usado en register, verify-email, password-reset, etc.
 */
export class MessageResponseDto {
  @ApiProperty({
    example: 'Operación completada correctamente',
    description: 'Mensaje descriptivo de la respuesta',
  })
  message: string;
}
