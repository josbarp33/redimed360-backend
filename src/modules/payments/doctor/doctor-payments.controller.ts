import { Body, Controller, Get, Post } from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBody,
  ApiBearerAuth,
} from '@nestjs/swagger';
import { Roles } from 'src/common/decorators/roles/roles.decorator';
import { Role } from 'src/common/enums/role.enum';
import { User } from 'src/common/decorators/user/user.decorator';
import { DoctorPaymentsService } from './doctor-payments.service';
import { InitiateManualPaymentDto } from '../dto/initiate-manual-payment.dto';
import { CreateCheckoutDto } from '../dto/create-checkout.dto';
import { CheckoutResponseDto } from '../dto/checkout-response.dto';

@ApiTags('Payments Doctor')
@ApiBearerAuth()
@Roles(Role.DOCTOR)
@Controller('doctor/payments')
export class DoctorPaymentsController {
  constructor(private readonly service: DoctorPaymentsService) {}

  @Get('methods')
  @ApiOperation({ summary: 'Métodos de pago disponibles (comprobante, Stripe, etc.)' })
  @ApiResponse({
    status: 200,
    description: 'Lista de métodos activos. Array de PaymentMethod (id, code, name, description, isActive, requiresApproval).',
    schema: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          id: { type: 'string', format: 'uuid' },
          code: { type: 'string' },
          name: { type: 'string' },
          description: { type: 'string', nullable: true },
          isActive: { type: 'boolean' },
          requiresApproval: { type: 'boolean' },
        },
      },
    },
  })
  getMethods() {
    return this.service.getAvailableMethods();
  }

  @Post('initiate-manual')
  @ApiOperation({
    summary: 'Iniciar pago con comprobante (transferencia/pago móvil). Requiere aprobación SUPER_ADMIN.',
  })
  @ApiBody({ type: InitiateManualPaymentDto })
  @ApiResponse({
    status: 201,
    description: 'Pago creado en PENDING_APPROVAL. Retorna Payment con plan y paymentMethod.',
    schema: {
      type: 'object',
      properties: {
        id: { type: 'string', format: 'uuid' },
        status: { type: 'string', example: 'PENDING_APPROVAL' },
        amount: { type: 'number' },
        proofUrl: { type: 'string', nullable: true },
        referenceNumber: { type: 'string', nullable: true },
        plan: { type: 'object' },
        paymentMethod: { type: 'object' },
        createdAt: { type: 'string', format: 'date-time' },
      },
    },
  })
  @ApiResponse({ status: 400, description: 'Plan o método no disponible' })
  initiateManual(
    @User() user,
    @Body() dto: InitiateManualPaymentDto,
  ) {
    return this.service.initiateManual(user.userId, dto);
  }

  @Post('create-checkout')
  @ApiOperation({
    summary: 'Crear sesión de pago con pasarela (Stripe). La membresía se activa al confirmar el pago.',
  })
  @ApiBody({ type: CreateCheckoutDto })
  @ApiResponse({
    status: 201,
    description: 'paymentId, checkoutUrl (redirigir al usuario), sessionId. Si Stripe no configurado: checkoutUrl null y message.',
    type: CheckoutResponseDto,
  })
  @ApiResponse({ status: 400, description: 'Plan o Stripe no disponible' })
  createCheckout(
    @User('userId') userId: string,
    @Body() dto: CreateCheckoutDto,
  ) {
    return this.service.createCheckout(userId, dto);
  }

  @Get('my-payments')
  @ApiOperation({ summary: 'Mis pagos (historial)' })
  @ApiResponse({
    status: 200,
    description: 'Lista de Payment del médico. Incluye plan, paymentMethod, doctorSubscription.',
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
          externalId: { type: 'string', nullable: true },
          plan: { type: 'object' },
          paymentMethod: { type: 'object' },
          doctorSubscription: { type: 'object', nullable: true },
          createdAt: { type: 'string', format: 'date-time' },
        },
      },
    },
  })
  getMyPayments(@User('userId') userId: string) {
    return this.service.getMyPayments(userId);
  }
}
