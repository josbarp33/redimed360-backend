import { ApiProperty } from '@nestjs/swagger';
import { PaymentStatus } from 'src/common/enums/payment-status.enum';

/**
 * Una fila del reporte de pagos (GET /admin/payment-reports/report).
 */
export class PaymentReportRowDto {
  @ApiProperty()
  id: string;
  @ApiProperty({ description: 'Fecha de procesamiento o creación' })
  date: Date | null;
  @ApiProperty({ nullable: true })
  doctorId: string | null;
  @ApiProperty({ nullable: true })
  doctorName: string | null;
  @ApiProperty({ nullable: true })
  planName: string | null;
  @ApiProperty({ nullable: true })
  planCode: string | null;
  @ApiProperty({ nullable: true })
  methodCode: string | null;
  @ApiProperty({ nullable: true })
  methodName: string | null;
  @ApiProperty({ example: 29.99 })
  amount: number;
  @ApiProperty({ enum: PaymentStatus })
  status: string;
}

/**
 * Respuesta de GET /admin/payment-reports/report.
 */
export class PaymentReportResponseDto {
  @ApiProperty({ type: [PaymentReportRowDto] })
  rows: PaymentReportRowDto[];
  @ApiProperty({ example: 100 })
  total: number;
  @ApiProperty({ example: 1 })
  page: number;
  @ApiProperty({ example: 50 })
  limit: number;
}
