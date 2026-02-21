import { ApiProperty } from '@nestjs/swagger';
import { IsEmail } from 'class-validator';

export class ResendVerificationDto {
  @ApiProperty({ example: 'usuario@ejemplo.com', description: 'Email para reenviar verificación' })
  @IsEmail()
  email: string;
}
