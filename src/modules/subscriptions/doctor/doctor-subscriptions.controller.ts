import { Body, Controller, Get, Post, Req } from "@nestjs/common";
import { ApiTags, ApiOperation, ApiResponse, ApiBody, ApiBearerAuth } from "@nestjs/swagger";
import { Roles } from "src/common/decorators/roles/roles.decorator";
import { Role } from "src/common/enums/role.enum";
import { SubscribeDto } from "../dto/subscribe.dto";
import { DoctorSubscriptionsService } from "./doctor-subscriptions.service";
import { User } from "src/common/decorators/user/user.decorator";

@ApiTags('Subscriptions Doctor')
@ApiBearerAuth()
@Roles(Role.DOCTOR)
@Controller('doctor/subscriptions')
export class DoctorSubscriptionsController {
  constructor(private service: DoctorSubscriptionsService) {}

  @Get('plans')
  @ApiOperation({ summary: 'Listar planes de suscripción activos' })
  @ApiResponse({
    status: 200,
    description: 'Lista de planes con isActive: true. Misma estructura que Admin GET /admin/subscriptions.',
    schema: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          id: { type: 'string', format: 'uuid' },
          code: { type: 'string' },
          name: { type: 'string' },
          description: { type: 'string' },
          price: { type: 'number' },
          durationInDays: { type: 'number' },
          isActive: { type: 'boolean' },
          featuredInSearch: { type: 'boolean' },
          highlightedProfile: { type: 'boolean' },
          canReceiveReviews: { type: 'boolean' },
          canReplyReviews: { type: 'boolean' },
          canSeeAnalytics: { type: 'boolean' },
          prioritySupport: { type: 'boolean' },
          maxLocations: { type: 'number' },
          maxAppointmentsPerMonth: { type: 'number' },
          profileBoostScore: { type: 'number' },
        },
      },
    },
  })
  getPlans() {
    return this.service.getPlans();
  }

  @Get('current')
  @ApiOperation({ 
    summary: 'Obtener suscripción actual', 
    description: 'Devuelve la suscripción ACTIVA. Si no hay activa, devuelve la última registrada. Si el médico es nuevo (sin suscripciones), devuelve null.' 
  })
  @ApiResponse({
    status: 200,
    description: 'Objeto de suscripción o null',
    schema: {
      type: 'object',
      nullable: true,
      properties: {
        id: { type: 'string', format: 'uuid' },
        status: { type: 'string', enum: ['ACTIVE', 'EXPIRED', 'CANCELLED'] },
        startsAt: { type: 'string', format: 'date-time' },
        endsAt: { type: 'string', format: 'date-time' },
        pricePaid: { type: 'number' },
        plan: { type: 'object' },
        createdAt: { type: 'string', format: 'date-time' },
      },
    },
  })
  getCurrentSubscription(@User() user) {
    return this.service.getCurrentSubscription(user.userId);
  }

  @Post('subscribe')
  @ApiOperation({ summary: 'Suscribirse a un plan' })
  @ApiBody({ type: SubscribeDto })
  @ApiResponse({
    status: 201,
    description: 'Suscripción creada. Retorna DoctorSubscription (id, doctor, plan, status, startsAt, endsAt, pricePaid, createdAt).',
    schema: {
      type: 'object',
      properties: {
        id: { type: 'string', format: 'uuid' },
        status: { type: 'string', enum: ['ACTIVE', 'EXPIRED', 'CANCELLED'] },
        startsAt: { type: 'string', format: 'date-time' },
        endsAt: { type: 'string', format: 'date-time' },
        pricePaid: { type: 'number' },
        plan: { type: 'object' },
        createdAt: { type: 'string', format: 'date-time' },
      },
    },
  })
  @ApiResponse({ status: 400, description: 'Plan no existe, inactivo o datos inválidos' })
  @ApiResponse({ status: 404, description: 'Plan no encontrado' })
  subscribe(
    @User() user,
    @Body() dto: SubscribeDto,
  ) {
    return this.service.subscribe(user.userId, dto);
  }
}
