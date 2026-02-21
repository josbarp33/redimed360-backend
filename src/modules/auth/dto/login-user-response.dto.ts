import { ApiProperty } from '@nestjs/swagger';
import { Role } from 'src/common/enums/role.enum';

/**
 * Objeto user dentro de LoginResponseDto y Refresh (Google callback).
 */
export class LoginUserResponseDto {
  @ApiProperty({ example: 'usuario@ejemplo.com', description: 'Email del usuario' })
  email: string;

  @ApiProperty({ enum: Role, example: Role.DOCTOR, description: 'Rol del usuario' })
  role: Role;

  @ApiProperty({
    example: true,
    description: 'Si el email está verificado (puede omitirse en refresh)',
    required: false,
  })
  isEmailVerified?: boolean;
}
