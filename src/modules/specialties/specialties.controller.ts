import { Controller, Get, Post, Body, Patch, Param, Delete, Query } from '@nestjs/common';
import { SpecialtiesService } from './specialties.service';
import { CreateSpecialtyDto } from './dto/create-specialty.dto';
import { UpdateSpecialtyDto } from './dto/update-specialty.dto';
import { Roles } from 'src/common/decorators/roles/roles.decorator';
import { Role } from 'src/common/enums/role.enum';
import { Public } from 'src/common/decorators/public/public.decorator';
import { ApiBearerAuth, ApiOperation, ApiTags, ApiResponse, ApiParam, ApiBody } from '@nestjs/swagger';

@ApiTags('Especialidades Médicas')
@Controller('specialties')
export class SpecialtiesController {
  constructor(private readonly specialtiesService: SpecialtiesService) {}

  @Roles(Role.SUPER_ADMIN)
  @Post()
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Crear nueva especialidad' })
  @ApiResponse({
    status: 201,
    description: 'Especialidad creada. Retorna Specialty (id, name, isActive, createdAt).',
    schema: {
      type: 'object',
      properties: {
        id: { type: 'string', format: 'uuid' },
        name: { type: 'string' },
        isActive: { type: 'boolean' },
        createdAt: { type: 'string', format: 'date-time' },
      },
    },
  })
  @ApiResponse({ status: 400, description: 'Especialidad ya existe' })
  create(@Body() createSpecialtyDto: CreateSpecialtyDto) {
    return this.specialtiesService.create(createSpecialtyDto);
  }
  
  @Public()
  @Get()
  @ApiOperation({ summary: 'Listar todas las especialidades' })
  @ApiResponse({
    status: 200,
    description: 'Lista de especialidades. Array de Specialty (id, name, isActive, createdAt).',
    schema: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          id: { type: 'string', format: 'uuid' },
          name: { type: 'string' },
          isActive: { type: 'boolean' },
          createdAt: { type: 'string', format: 'date-time' },
        },
      },
    },
  })
  findAll() {
    return this.specialtiesService.findAll();
  }
  
  @Public()
  @Get('paginate')
  @ApiOperation({ summary: 'Listar especialidades paginadas' })
  @ApiResponse({
    status: 200,
    description: 'Lista paginada. { data: Specialty[], meta: { total, lastPage, currentPage } }.',
    schema: {
      type: 'object',
      properties: {
        data: {
          type: 'array',
          items: {
            type: 'object',
            properties: {
              id: { type: 'string', format: 'uuid' },
              name: { type: 'string' },
              isActive: { type: 'boolean' },
              createdAt: { type: 'string', format: 'date-time' },
            },
          },
        },
        meta: {
          type: 'object',
          properties: {
            total: { type: 'number' },
            lastPage: { type: 'number' },
            currentPage: { type: 'number' },
          },
        },
      },
    },
  })
  findAllPaginate(
    @Query('page') page?: number,
    @Query('limit') limit?: number,
  ) {
    return this.specialtiesService.findAllPaginate({
      page: page ? Number(page) : undefined,
      limit: limit ? Number(limit) : undefined,
    });
  }
  
  @Public()
  @Get(':id')
  @ApiOperation({ summary: 'Obtener datos de una especialidad' })
  @ApiParam({ name: 'id', description: 'ID de la especialidad' })
  @ApiResponse({
    status: 200,
    description: 'Especialidad encontrada. Specialty (id, name, isActive, createdAt).',
    schema: {
      type: 'object',
      properties: {
        id: { type: 'string', format: 'uuid' },
        name: { type: 'string' },
        isActive: { type: 'boolean' },
        createdAt: { type: 'string', format: 'date-time' },
      },
    },
  })
  @ApiResponse({ status: 404, description: 'Especialidad no encontrada' })
  findOne(@Param('id') id: string) {
    return this.specialtiesService.findOne(id);
  }
  
  
  @Roles(Role.SUPER_ADMIN)
  @Patch(':id')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Actualizar datos de la especialidad' })
  @ApiParam({ name: 'id', description: 'ID de la especialidad' })
  @ApiBody({ type: UpdateSpecialtyDto })
  @ApiResponse({
    status: 200,
    description: 'Especialidad actualizada. Retorna Specialty.',
    schema: {
      type: 'object',
      properties: {
        id: { type: 'string', format: 'uuid' },
        name: { type: 'string' },
        isActive: { type: 'boolean' },
        createdAt: { type: 'string', format: 'date-time' },
      },
    },
  })
  @ApiResponse({ status: 404, description: 'Especialidad no encontrada' })
  update(@Param('id') id: string, @Body() updateSpecialtyDto: UpdateSpecialtyDto) {
    return this.specialtiesService.update(id, updateSpecialtyDto);
  }
  
  @Roles(Role.SUPER_ADMIN)
  @Patch(':id/deactivate')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Activar/desactivar especialidad (toggle isActive)' })
  @ApiParam({ name: 'id', description: 'ID de la especialidad' })
  @ApiResponse({
    status: 200,
    description: 'Estado actualizado. Retorna UpdateResult { affected }.',
    schema: { type: 'object', properties: { affected: { type: 'number' } } },
  })
  @ApiResponse({ status: 404, description: 'Especialidad no encontrada' })
  deactivate(@Param('id') id: string) {
    return this.specialtiesService.deactivate(id);
  }
}
