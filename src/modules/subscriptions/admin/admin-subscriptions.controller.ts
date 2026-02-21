import { Body, Controller, Get, Param, Patch, Post } from "@nestjs/common";
import { ApiTags, ApiOperation, ApiResponse, ApiBody, ApiParam, ApiBearerAuth } from "@nestjs/swagger";
import { Roles } from "src/common/decorators/roles/roles.decorator";
import { Role } from "src/common/enums/role.enum";
import { AdminSubscriptionsService } from "./admin-subscriptions.service";
import { CreatePlanDto } from "../dto/create-plan.dto";

@ApiTags('Subscriptions Admin')
@ApiBearerAuth()
@Roles(Role.SUPER_ADMIN)
@Controller('admin/subscriptions')
export class AdminSubscriptionsController {
  constructor(private service: AdminSubscriptionsService) {}

  @Post()
  @ApiOperation({ summary: 'Crear plan de suscripción' })
  @ApiBody({ type: CreatePlanDto })
  @ApiResponse({
    status: 201,
    description: 'Plan creado. Retorna SubscriptionPlan (id, code, name, description, price, durationInDays, features, limits, isActive, createdAt, updatedAt).',
    schema: {
      type: 'object',
      properties: {
        id: { type: 'string', format: 'uuid' },
        code: { type: 'string', example: 'BASIC' },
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
        createdAt: { type: 'string', format: 'date-time' },
        updatedAt: { type: 'string', format: 'date-time' },
      },
    },
  })
  @ApiResponse({ status: 400, description: 'Datos inválidos' })
  create(@Body() dto: CreatePlanDto) {
    return this.service.create(dto);
  }

  @Get()
  @ApiOperation({ summary: 'Listar todos los planes de suscripción' })
  @ApiResponse({ status: 200, description: 'Lista de planes' })
  findAll() {
    return this.service.findAll();
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Actualizar plan de suscripción' })
  @ApiParam({ name: 'id', description: 'ID del plan' })
  @ApiBody({ type: CreatePlanDto, required: false, description: 'Campos a actualizar (parcial)' })
  @ApiResponse({
    status: 200,
    description: 'Plan actualizado. Retorna SubscriptionPlan (UpdateResult si solo se actualiza isActive en deactivate).',
    schema: { type: 'object', description: 'SubscriptionPlan actualizado' },
  })
  @ApiResponse({ status: 404, description: 'Plan no encontrado' })
  update(@Param('id') id: string, @Body() dto: Partial<CreatePlanDto>) {
    return this.service.update(id, dto);
  }

  @Patch(':id/deactivate')
  @ApiOperation({ summary: 'Desactivar plan de suscripción' })
  @ApiParam({ name: 'id', description: 'ID del plan' })
  @ApiResponse({
    status: 200,
    description: 'Plan desactivado. Retorna UpdateResult { affected, raw, generatedMaps }.',
    schema: { type: 'object', properties: { affected: { type: 'number' } } },
  })
  @ApiResponse({ status: 404, description: 'Plan no encontrado' })
  deactivate(@Param('id') id: string) {
    return this.service.deactivate(id);
  }
}
