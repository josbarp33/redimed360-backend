import { Body, Controller, Delete, Get, Param, Patch, Post } from "@nestjs/common";
import { ApiTags, ApiOperation, ApiResponse, ApiBody, ApiParam, ApiBearerAuth } from "@nestjs/swagger";
import { Roles } from "src/common/decorators/roles/roles.decorator";
import { Role } from "src/common/enums/role.enum";
import { SchedulesService } from "./schedules.service";
import { User } from "src/common/decorators/user/user.decorator";
import { BulkCreateScheduleDto } from "./dto/bulk-create-schedule.dto";
import { UpdateScheduleDto } from "./dto/update-schedule.dto";
import { MessageResponseDto } from "src/common/dto";

@ApiTags('Schedules')
@ApiBearerAuth()
@Roles(Role.DOCTOR)
@Controller('schedules')
export class SchedulesController {
  constructor(private readonly schedulesService: SchedulesService) {}

  @Post('bulk')
  @ApiOperation({ summary: 'Crear horarios en bloque para una ubicación' })
  @ApiBody({ type: BulkCreateScheduleDto })
  @ApiResponse({
    status: 201,
    description: 'Horarios creados. Retorna array de Schedule (id, dayOfWeek, startTime, endTime, location).',
    schema: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          id: { type: 'string', format: 'uuid' },
          dayOfWeek: { type: 'number', description: '0=Dom, 1=Lun, ..., 6=Sab' },
          startTime: { type: 'string', example: '09:00' },
          endTime: { type: 'string', example: '17:00' },
        },
      },
    },
  })
  @ApiResponse({ status: 400, description: 'Datos inválidos o horarios solapados' })
  @ApiResponse({ status: 404, description: 'Ubicación no encontrada' })
  createBulk(
    @User() user,
    @Body() dto: BulkCreateScheduleDto,
  ) {
    return this.schedulesService.createBulk(user.userId, dto);
  }

  @Get('location/:locationId')
  @ApiOperation({ summary: 'Obtener horarios por ubicación' })
  @ApiParam({ name: 'locationId', description: 'ID de la ubicación' })
  @ApiResponse({
    status: 200,
    description: 'Lista de horarios de la ubicación. Ordenados por dayOfWeek y startTime.',
    schema: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          id: { type: 'string', format: 'uuid' },
          dayOfWeek: { type: 'number' },
          startTime: { type: 'string' },
          endTime: { type: 'string' },
        },
      },
    },
  })
  @ApiResponse({ status: 404, description: 'Ubicación no encontrada' })
  findByLocation(@Param('locationId') locationId: string) {
    return this.schedulesService.findByLocation(locationId);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Actualizar un horario' })
  @ApiParam({ name: 'id', description: 'ID del horario' })
  @ApiBody({ type: UpdateScheduleDto })
  @ApiResponse({
    status: 200,
    description: 'Horario actualizado. Misma estructura que GET location/:locationId.',
    schema: {
      type: 'object',
      properties: {
        id: { type: 'string', format: 'uuid' },
        dayOfWeek: { type: 'number' },
        startTime: { type: 'string' },
        endTime: { type: 'string' },
      },
    },
  })
  @ApiResponse({ status: 403, description: 'No autorizado' })
  @ApiResponse({ status: 404, description: 'Horario no encontrado' })
  update(
    @User() user,
    @Param('id') id: string,
    @Body() dto: UpdateScheduleDto,
  ) {
    return this.schedulesService.update(user.userId, id, dto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Eliminar un horario' })
  @ApiParam({ name: 'id', description: 'ID del horario' })
  @ApiResponse({
    status: 200,
    description: 'Horario eliminado. Retorna { message: "Horario eliminado" }.',
    type: MessageResponseDto,
  })
  @ApiResponse({ status: 403, description: 'No autorizado' })
  @ApiResponse({ status: 404, description: 'Horario no encontrado' })
  remove(
    @User() user,
    @Param('id') id: string,
  ) {
    return this.schedulesService.remove(user.userId, id);
  }
}
