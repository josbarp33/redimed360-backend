import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsNotEmpty, IsNumber, IsOptional, IsString } from 'class-validator';

export class InitiateManualPaymentDto {
  @ApiProperty({ example: 'uuid-plan', description: 'ID del plan de suscripción' })
  @IsNotEmpty()
  @IsString()
  planId: string;

  @ApiProperty({
    example: 'https://storage.ejemplo.com/comprobante.jpg',
    description: 'URL del comprobante de pago (transferencia, pago móvil)',
  })
  @IsNotEmpty()
  @IsString()
  proofUrl: string;

  @ApiPropertyOptional({ example: 'OP-123456', description: 'Número de referencia u operación' })
  @IsOptional()
  @IsString()
  referenceNumber?: string;

  @ApiProperty({ example: 100.00, description: 'Cantidad pagada en Bs' })
  @IsNotEmpty()
  @IsNumber()
  amountPaid: number;

  @ApiProperty({ example: 'uuid-payment-method', description: 'ID del método de pago' })
  @IsNotEmpty()
  @IsString()
  paymentMethodId: string;
}
