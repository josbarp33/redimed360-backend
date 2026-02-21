import { ApiProperty } from '@nestjs/swagger';

/**
 * Respuesta del endpoint POST /auth/register.
 * El frontend debe esperar este formato para mostrar mensaje y estado de verificación.
 */
export class RegisterResponseDto {
  @ApiProperty({
    example: 'Registration successful. Please verify your email.',
    description: 'Mensaje indicando que debe verificar el email',
  })
  message: string;

  @ApiProperty({
    example: false,
    description: 'Si el email ya está verificado (siempre false tras registro)',
  })
  isEmailVerified: boolean;
}
