import { ApiProperty } from '@nestjs/swagger';
import { IsString, MinLength } from 'class-validator';

export class ResetPasswordDto {
  @ApiProperty({ description: 'Token recibido por email para recuperar contraseña' })
  @IsString()
  token: string;

  @ApiProperty({ example: 'nuevaPassword123', minLength: 8, description: 'Nueva contraseña (mín. 8 caracteres)' })
  @MinLength(8)
  password: string;
}
