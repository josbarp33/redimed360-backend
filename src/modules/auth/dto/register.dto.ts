import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsEnum, IsString, MinLength } from 'class-validator';
import { Role } from '../../../common/enums/role.enum';

export class RegisterDto {
  @ApiProperty({ example: 'usuario@ejemplo.com', description: 'Email del usuario' })
  @IsEmail()
  email: string;

  @ApiProperty({ example: 'password123', minLength: 6, description: 'Contraseña (mín. 6 caracteres)' })
  @IsString()
  @MinLength(6)
  password: string;

  @ApiProperty({ enum: Role, description: 'Rol: SUPER_ADMIN | USER_ADMIN | DOCTOR | PATIENT' })
  @IsEnum(Role)
  role: Role;
}
