import { ApiProperty } from '@nestjs/swagger';

export class PaymentMetricsByMethodDto {
  @ApiProperty({ example: 'MANUAL_PROOF', description: 'Código del método' })
  methodCode: string;
  @ApiProperty({ example: 'Transferencia / Pago móvil', description: 'Nombre del método' })
  methodName: string;
  @ApiProperty({ example: 15, description: 'Cantidad de transacciones' })
  count: number;
  @ApiProperty({ example: 1500.5, description: 'Total cobrado' })
  total: number;
}

/**
 * Respuesta de GET /admin/payment-reports/metrics.
 */
export class PaymentMetricsResponseDto {
  @ApiProperty({ example: 5000.25, description: 'Total cobrado (APPROVED + COMPLETED)' })
  totalReceived: number;

  @ApiProperty({ example: 42, description: 'Número de transacciones' })
  transactionsCount: number;

  @ApiProperty({
    type: [PaymentMetricsByMethodDto],
    description: 'Desglose por método de pago',
  })
  byMethod: PaymentMetricsByMethodDto[];

  @ApiProperty({
    example: { from: '2025-01-01', to: '2025-01-31' },
    description: 'Filtros aplicados (fechas ISO)',
  })
  filters: { from?: string; to?: string };
}
