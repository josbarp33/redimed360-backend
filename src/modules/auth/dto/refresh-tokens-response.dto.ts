import { ApiProperty } from '@nestjs/swagger';

/**
 * Respuesta del endpoint POST /auth/refresh.
 * Nuevos tokens; el frontend debe reemplazar los almacenados.
 */
export class RefreshTokensResponseDto {
  @ApiProperty({
    example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
    description: 'Nuevo JWT access token',
  })
  accessToken: string;

  @ApiProperty({
    example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
    description: 'Nuevo JWT refresh token',
  })
  refreshToken: string;
}
