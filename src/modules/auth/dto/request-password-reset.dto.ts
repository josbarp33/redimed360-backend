import { ApiProperty } from '@nestjs/swagger';
import { IsEmail } from 'class-validator';

export class RequestPasswordResetDto {
  @ApiProperty({ example: 'usuario@ejemplo.com', description: 'Email para enviar enlace de recuperación' })
  @IsEmail()
  email: string;
}
