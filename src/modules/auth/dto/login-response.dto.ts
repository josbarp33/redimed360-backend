import { ApiProperty } from '@nestjs/swagger';
import { LoginUserResponseDto } from './login-user-response.dto';

/**
 * Respuesta del endpoint POST /auth/login y GET /auth/google/callback.
 * Incluye tokens JWT y datos básicos del usuario para el frontend.
 */
export class LoginResponseDto {
  @ApiProperty({
    example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
    description: 'JWT access token. Enviar en header: Authorization: Bearer <token>',
  })
  accessToken: string;

  @ApiProperty({
    example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
    description: 'JWT refresh token. Usar en POST /auth/refresh para renovar accessToken',
  })
  refreshToken: string;

  @ApiProperty({
    type: LoginUserResponseDto,
    description: 'Datos del usuario autenticado',
  })
  user: LoginUserResponseDto;
}
