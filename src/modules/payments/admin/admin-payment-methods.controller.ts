import { Body, Controller, Get, Param, Patch, Post } from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBody,
  ApiParam,
  ApiBearerAuth,
} from '@nestjs/swagger';
import { Roles } from 'src/common/decorators/roles/roles.decorator';
import { Role } from 'src/common/enums/role.enum';
import { AdminPaymentMethodsService } from './admin-payment-methods.service';
import { CreatePaymentMethodDto } from '../dto/create-payment-method.dto';
import { UpdatePaymentMethodDto } from '../dto/update-payment-method.dto';

@ApiTags('Payments Admin - Métodos de pago')
@ApiBearerAuth()
@Roles(Role.SUPER_ADMIN)
@Controller('admin/payment-methods')
export class AdminPaymentMethodsController {
  constructor(private readonly service: AdminPaymentMethodsService) {}

  @Post()
  @ApiOperation({ summary: 'Crear método de pago (MANUAL_PROOF, STRIPE, etc.)' })
  @ApiBody({ type: CreatePaymentMethodDto })
  @ApiResponse({
    status: 201,
    description: 'Método creado. Retorna PaymentMethod (id, code, name, description, isActive, requiresApproval, config, createdAt, updatedAt).',
    schema: {
      type: 'object',
      properties: {
        id: { type: 'string', format: 'uuid' },
        code: { type: 'string' },
        name: { type: 'string' },
        description: { type: 'string', nullable: true },
        isActive: { type: 'boolean' },
        requiresApproval: { type: 'boolean' },
        config: { type: 'object', nullable: true },
        createdAt: { type: 'string', format: 'date-time' },
        updatedAt: { type: 'string', format: 'date-time' },
      },
    },
  })
  @ApiResponse({ status: 400, description: 'Datos inválidos o code duplicado' })
  create(@Body() dto: CreatePaymentMethodDto) {
    return this.service.create(dto);
  }

  @Get()
  @ApiOperation({ summary: 'Listar todos los métodos de pago' })
  @ApiResponse({
    status: 200,
    description: 'Lista de PaymentMethod ordenados por code.',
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
          createdAt: { type: 'string', format: 'date-time' },
          updatedAt: { type: 'string', format: 'date-time' },
        },
      },
    },
  })
  findAll() {
    return this.service.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener un método por ID' })
  @ApiParam({ name: 'id', description: 'ID del método' })
  @ApiResponse({
    status: 200,
    description: 'Método encontrado. Misma estructura que POST.',
    schema: {
      type: 'object',
      properties: {
        id: { type: 'string', format: 'uuid' },
        code: { type: 'string' },
        name: { type: 'string' },
        description: { type: 'string', nullable: true },
        isActive: { type: 'boolean' },
        requiresApproval: { type: 'boolean' },
        config: { type: 'object', nullable: true },
        createdAt: { type: 'string', format: 'date-time' },
        updatedAt: { type: 'string', format: 'date-time' },
      },
    },
  })
  @ApiResponse({ status: 404, description: 'No encontrado' })
  findOne(@Param('id') id: string) {
    return this.service.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Actualizar método de pago' })
  @ApiParam({ name: 'id', description: 'ID del método' })
  @ApiBody({ type: UpdatePaymentMethodDto })
  @ApiResponse({
    status: 200,
    description: 'Método actualizado. Misma estructura que GET :id.',
    schema: { type: 'object', description: 'PaymentMethod actualizado' },
  })
  @ApiResponse({ status: 404, description: 'No encontrado' })
  update(@Param('id') id: string, @Body() dto: UpdatePaymentMethodDto) {
    return this.service.update(id, dto);
  }

  @Patch(':id/deactivate')
  @ApiOperation({ summary: 'Activar/desactivar método de pago (toggle isActive)' })
  @ApiParam({ name: 'id', description: 'ID del método' })
  @ApiResponse({
    status: 200,
    description: 'Estado actualizado. Retorna PaymentMethod con isActive cambiado.',
    schema: { type: 'object', description: 'PaymentMethod con isActive actualizado' },
  })
  @ApiResponse({ status: 404, description: 'No encontrado' })
  deactivate(@Param('id') id: string) {
    return this.service.deactivate(id);
  }
}
