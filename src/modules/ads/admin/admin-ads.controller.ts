import { Body, Controller, Get, Param, Patch, Post } from "@nestjs/common";
import { Roles } from "src/common/decorators/roles/roles.decorator";
import { Role } from "src/common/enums/role.enum";
import { AdminAdsService } from "./admin-ads.service";
import { CreateAdvertisementPlanDto } from "../dto/create-advertisement-plan.dto";
import { ApiBearerAuth, ApiBody, ApiOperation, ApiParam, ApiResponse, ApiTags } from "@nestjs/swagger";
import { UpdateAdvertisementPlanDto } from "../dto/update-advertisement-plan.dto";

@ApiTags('Ads Admin')
@ApiBearerAuth()
@Roles(Role.SUPER_ADMIN)
@Controller('admin/ads')
export class AdminAdsController {

    constructor(
        private readonly adsService: AdminAdsService
    ) {}

    @Post()
    @ApiOperation({ summary: 'Crear plan de publicidad' })
    @ApiBody({ type: CreateAdvertisementPlanDto })
    @ApiResponse({
      status: 201,
      description: 'Plan creado. Retorna AdvertisementPlan (id, name, description, type, quantityDays, price, isActive, createdAt, updatedAt).',
      schema: {
        type: 'object',
        properties: {
          id: { type: 'string', format: 'uuid' },
          name: { type: 'string' },
          description: { type: 'string' },
          type: { type: 'string', enum: ['PRIMARY', 'SECONDARY'] },
          quantityDays: { type: 'number' },
          price: { type: 'number' },
          isActive: { type: 'boolean' },
          createdAt: { type: 'string', format: 'date-time' },
          updatedAt: { type: 'string', format: 'date-time' },
        },
      },
    })
    create(
        @Body() dto: CreateAdvertisementPlanDto
    ){
        return this.adsService.create(dto);
    }
    
    @Get()
    @ApiOperation({ summary: 'Listar los planes de publicidad' })
    @ApiResponse({
      status: 200,
      description: 'Lista de planes. Array de AdvertisementPlan (misma estructura que POST).',
      schema: {
        type: 'array',
        items: {
          type: 'object',
          properties: {
            id: { type: 'string', format: 'uuid' },
            name: { type: 'string' },
            description: { type: 'string' },
            type: { type: 'string', enum: ['PRIMARY', 'SECONDARY'] },
            quantityDays: { type: 'number' },
            price: { type: 'number' },
            isActive: { type: 'boolean' },
            createdAt: { type: 'string', format: 'date-time' },
            updatedAt: { type: 'string', format: 'date-time' },
          },
        },
      },
    })
    findAll() {
        return this.adsService.findAll();
    }
    
    @Patch(':id')
    @ApiOperation({ summary: 'Actualizar plan de publicidad' })
    @ApiParam({ name: 'id', description: 'ID del plan de publicidad' })
    @ApiBody({ type: UpdateAdvertisementPlanDto, required: false, description: 'Campos a actualizar (parcial)' })
    @ApiResponse({
      status: 200,
      description: 'Plan actualizado. Retorna AdvertisementPlan.',
      schema: {
        type: 'object',
        properties: {
          id: { type: 'string', format: 'uuid' },
          name: { type: 'string' },
          description: { type: 'string' },
          type: { type: 'string', enum: ['PRIMARY', 'SECONDARY', 'SPOTLIGHT'] },
          quantityDays: { type: 'number' },
          price: { type: 'number' },
          isActive: { type: 'boolean' },
          updatedAt: { type: 'string', format: 'date-time' },
        },
      },
    })
    @ApiResponse({ status: 404, description: 'Plan no encontrado' })
    update(
        @Param('id') id: string,
        @Body() dto: UpdateAdvertisementPlanDto
    ) {
        return this.adsService.update(id, dto);
    }

    @Patch(':id/deactivate')
    @ApiOperation({ summary: 'Desactivar plan de publicidad' })
    @ApiParam({ name: 'id', description: 'ID del plan de publicidad' })
    @ApiResponse({
      status: 200,
      description: 'Plan desactivado. Retorna UpdateResult { affected, raw, generatedMaps }.',
      schema: { type: 'object', properties: { affected: { type: 'number' } } },
    })
    @ApiResponse({ status: 404, description: 'Plan no encontrado' })
    deactivate(
        @Param('id') id: string
    ) {
        return this.adsService.deactivate(id);
    }

}