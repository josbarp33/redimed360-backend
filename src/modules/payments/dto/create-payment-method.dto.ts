import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsBoolean, IsNotEmpty, IsObject, IsOptional, IsString } from 'class-validator';

export class CreatePaymentMethodDto {
  @ApiProperty({ example: 'MANUAL_PROOF', description: 'Código único: MANUAL_PROOF, STRIPE, etc.' })
  @IsNotEmpty()
  @IsString()
  code: string;

  @ApiProperty({ example: 'Transferencia / comprobante', description: 'Nombre para mostrar' })
  @IsNotEmpty()
  @IsString()
  name: string;

  @ApiPropertyOptional({ description: 'Descripción del método' })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiPropertyOptional({ default: true, description: 'Disponible para uso' })
  @IsOptional()
  @IsBoolean()
  isActive?: boolean;

  @ApiProperty({
    default: true,
    description: 'true = requiere aprobación SUPER_ADMIN (ej. comprobante). false = activación automática (pasarela).',
  })
  @IsOptional()
  @IsBoolean()
  requiresApproval?: boolean;

  @ApiPropertyOptional({ description: 'Config (nombres de env, flags). No guardar secretos.' })
  @IsOptional()
  @IsObject()
  config?: Record<string, unknown>;
}
