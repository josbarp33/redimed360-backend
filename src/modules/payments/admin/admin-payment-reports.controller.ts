import { Controller, Get, Query } from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiQuery,
  ApiBearerAuth,
} from '@nestjs/swagger';
import { Roles } from 'src/common/decorators/roles/roles.decorator';
import { Role } from 'src/common/enums/role.enum';
import { AdminPaymentReportsService } from './admin-payment-reports.service';
import { PaymentMetricsResponseDto } from '../dto/payment-metrics-response.dto';
import { PaymentReportResponseDto } from '../dto/payment-report-row.dto';

@ApiTags('Payments Admin - Reportes')
@ApiBearerAuth()
@Roles(Role.SUPER_ADMIN)
@Controller('admin/payment-reports')
export class AdminPaymentReportsController {
  constructor(private readonly service: AdminPaymentReportsService) {}

  @Get('metrics')
  @ApiOperation({ summary: 'Métricas de pagos recibidos por membresías (APPROVED + COMPLETED)' })
  @ApiQuery({ name: 'from', required: false, description: 'ISO date' })
  @ApiQuery({ name: 'to', required: false, description: 'ISO date' })
  @ApiResponse({
    status: 200,
    description: 'Métricas agregadas: total cobrado, cantidad de transacciones, desglose por método.',
    type: PaymentMetricsResponseDto,
  })
  getMetrics(
    @Query('from') from?: string,
    @Query('to') to?: string,
  ) {
    return this.service.getMetrics({ from, to });
  }

  @Get('report')
  @ApiOperation({ summary: 'Reporte de pagos cobrados (para exportar)' })
  @ApiQuery({ name: 'from', required: false })
  @ApiQuery({ name: 'to', required: false })
  @ApiQuery({ name: 'paymentMethodId', required: false })
  @ApiQuery({ name: 'page', required: false })
  @ApiQuery({ name: 'limit', required: false })
  @ApiResponse({
    status: 200,
    description: 'Filas para exportar (Excel/CSV). rows[], total, page, limit.',
    type: PaymentReportResponseDto,
  })
  getReport(
    @Query('from') from?: string,
    @Query('to') to?: string,
    @Query('paymentMethodId') paymentMethodId?: string,
    @Query('page') page?: number,
    @Query('limit') limit?: number,
  ) {
    return this.service.getReport({
      from,
      to,
      paymentMethodId,
      page: page ? Number(page) : undefined,
      limit: limit ? Number(limit) : undefined,
    });
  }
}
