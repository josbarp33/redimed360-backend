import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsString } from 'class-validator';

export class ReviewPaymentDto {
  @ApiPropertyOptional({ example: 'Comprobante verificado, pago aprobado.', description: 'Notas del admin (obligatorio al rechazar)' })
  @IsOptional()
  @IsString()
  adminNotes?: string;
}
