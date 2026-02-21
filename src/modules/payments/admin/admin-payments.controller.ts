import { Body, Controller, Get, Param, Patch, Query } from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBody,
  ApiParam,
  ApiQuery,
  ApiBearerAuth,
} from '@nestjs/swagger';
import { Roles } from 'src/common/decorators/roles/roles.decorator';
import { Role } from 'src/common/enums/role.enum';
import { User } from 'src/common/decorators/user/user.decorator';
import { AdminPaymentsService } from './admin-payments.service';
import { ReviewPaymentDto } from '../dto/review-payment.dto';
import { PaymentStatus } from 'src/common/enums/payment-status.enum';

@ApiTags('Payments Admin - Pagos')
@ApiBearerAuth()
@Roles(Role.SUPER_ADMIN)
@Controller('admin/payments')
export class AdminPaymentsController {
  constructor(private readonly service: AdminPaymentsService) {}

  @Get()
  @ApiOperation({ summary: 'Listar pagos con filtros' })
  @ApiQuery({ name: 'status', enum: PaymentStatus, required: false })
  @ApiQuery({ name: 'paymentMethodId', required: false })
  @ApiQuery({ name: 'from', required: false, description: 'ISO date' })
  @ApiQuery({ name: 'to', required: false, description: 'ISO date' })
  @ApiQuery({ name: 'page', required: false })
  @ApiQuery({ name: 'limit', required: false })
  @ApiResponse({
    status: 200,
    description: 'Lista paginada. { items: Payment[], total, page, limit }. Payment incluye plan, paymentMethod, doctor.',
    schema: {
      type: 'object',
      properties: {
        items: {
          type: 'array',
          items: {
            type: 'object',
            properties: {
              id: { type: 'string', format: 'uuid' },
              status: { type: 'string', enum: ['PENDING_APPROVAL', 'PENDING', 'APPROVED', 'REJECTED', 'COMPLETED', 'FAILED', 'CANCELLED'] },
              amount: { type: 'number' },
              proofUrl: { type: 'string', nullable: true },
              referenceNumber: { type: 'string', nullable: true },
              externalId: { type: 'string', nullable: true },
              adminNotes: { type: 'string', nullable: true },
              processedAt: { type: 'string', format: 'date-time', nullable: true },
              plan: { type: 'object' },
              paymentMethod: { type: 'object' },
              doctor: { type: 'object' },
              createdAt: { type: 'string', format: 'date-time' },
            },
          },
        },
        total: { type: 'number' },
        page: { type: 'number' },
        limit: { type: 'number' },
      },
    },
  })
  findAll(
    @Query('status') status?: PaymentStatus,
    @Query('paymentMethodId') paymentMethodId?: string,
    @Query('from') from?: string,
    @Query('to') to?: string,
    @Query('page') page?: number,
    @Query('limit') limit?: number,
  ) {
    return this.service.findAll({
      status,
      paymentMethodId,
      from,
      to,
      page: page ? Number(page) : undefined,
      limit: limit ? Number(limit) : undefined,
    });
  }

  @Get('pending-approval')
  @ApiOperation({ summary: 'Pagos con comprobante pendientes de aprobación' })
  @ApiResponse({
    status: 200,
    description: 'Lista de Payment con status PENDING_APPROVAL. Misma estructura que items[] en GET /.',
    schema: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          id: { type: 'string', format: 'uuid' },
          status: { type: 'string' },
          amount: { type: 'number' },
          proofUrl: { type: 'string', nullable: true },
          referenceNumber: { type: 'string', nullable: true },
          plan: { type: 'object' },
          paymentMethod: { type: 'object' },
          doctor: { type: 'object' },
          createdAt: { type: 'string', format: 'date-time' },
        },
      },
    },
  })
  getPendingApproval() {
    return this.service.getPendingApproval();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener un pago por ID' })
  @ApiParam({ name: 'id', description: 'ID del pago' })
  @ApiResponse({
    status: 200,
    description: 'Pago encontrado. Incluye plan, paymentMethod.',
    schema: {
      type: 'object',
      properties: {
        id: { type: 'string', format: 'uuid' },
        status: { type: 'string', enum: ['PENDING_APPROVAL', 'PENDING', 'APPROVED', 'REJECTED', 'COMPLETED', 'FAILED', 'CANCELLED'] },
        amount: { type: 'number' },
        proofUrl: { type: 'string', nullable: true },
        referenceNumber: { type: 'string', nullable: true },
        externalId: { type: 'string', nullable: true },
        adminNotes: { type: 'string', nullable: true },
        processedAt: { type: 'string', format: 'date-time', nullable: true },
        plan: { type: 'object' },
        paymentMethod: { type: 'object' },
        doctor: { type: 'object' },
        doctorSubscription: { type: 'object', nullable: true },
        createdAt: { type: 'string', format: 'date-time' },
      },
    },
  })
  @ApiResponse({ status: 404, description: 'No encontrado' })
  findOne(@Param('id') id: string) {
    return this.service.findOne(id);
  }

  @Patch(':id/approve')
  @ApiOperation({ summary: 'Aprobar pago (comprobante). Activa la membresía.' })
  @ApiParam({ name: 'id', description: 'ID del pago' })
  @ApiBody({ type: ReviewPaymentDto })
  @ApiResponse({
    status: 200,
    description: 'Pago aprobado y membresía activada. Retorna Payment actualizado (igual que GET :id).',
    schema: { type: 'object', description: 'Payment con status APPROVED, processedAt, doctorSubscription' },
  })
  @ApiResponse({ status: 400, description: 'Estado no es PENDING_APPROVAL' })
  @ApiResponse({ status: 404, description: 'No encontrado' })
  approve(
    @Param('id') id: string,
    @Body() dto: ReviewPaymentDto,
    @User('userId') adminUserId: string,
  ) {
    return this.service.approve(id, dto, adminUserId);
  }

  @Patch(':id/reject')
  @ApiOperation({ summary: 'Rechazar pago (comprobante)' })
  @ApiParam({ name: 'id', description: 'ID del pago' })
  @ApiBody({ type: ReviewPaymentDto })
  @ApiResponse({
    status: 200,
    description: 'Pago rechazado. Retorna Payment actualizado (status REJECTED, adminNotes).',
    schema: { type: 'object', description: 'Payment con status REJECTED' },
  })
  @ApiResponse({ status: 400, description: 'Estado no es PENDING_APPROVAL' })
  @ApiResponse({ status: 404, description: 'No encontrado' })
  reject(
    @Param('id') id: string,
    @Body() dto: ReviewPaymentDto,
    @User('userId') adminUserId: string,
  ) {
    return this.service.reject(id, dto, adminUserId);
  }
}
