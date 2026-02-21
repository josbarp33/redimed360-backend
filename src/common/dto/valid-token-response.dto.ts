import { ApiProperty } from '@nestjs/swagger';

/**
 * Respuesta de validación de token (ej. password-reset/validate).
 */
export class ValidTokenResponseDto {
  @ApiProperty({ example: true, description: 'Token válido' })
  valid: boolean;
}
