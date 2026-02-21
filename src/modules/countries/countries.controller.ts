import { Controller, Get, Param, Patch } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiParam, ApiBearerAuth } from '@nestjs/swagger';
import { CountriesService } from './countries.service';
import { Roles } from 'src/common/decorators/roles/roles.decorator';
import { Role } from 'src/common/enums/role.enum';
import { Public } from 'src/common/decorators/public/public.decorator';

@ApiTags('Countries')
@Controller('countries')
export class CountriesController {
  constructor(private readonly countriesService: CountriesService) {}
  
  @Roles(Role.SUPER_ADMIN)
  @ApiBearerAuth()
  @Get()
  @ApiOperation({ summary: 'Listar todos los países (Super Admin)' })
  @ApiResponse({
    status: 200,
    description: 'Lista de países. Array de Country (id, name, es_name, isActive).',
    schema: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          id: { type: 'string', format: 'uuid' },
          name: { type: 'string' },
          es_name: { type: 'string' },
          isActive: { type: 'boolean' },
        },
      },
    },
  })
  findAll(){
    return this.countriesService.findAll();
  }
  
  @Public()
  @Get('active')
  @ApiOperation({ summary: 'Listar países activos (público)' })
  @ApiResponse({
    status: 200,
    description: 'Lista de países con isActive: true. Misma estructura que GET /.',
    schema: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          id: { type: 'string', format: 'uuid' },
          name: { type: 'string' },
          es_name: { type: 'string' },
          isActive: { type: 'boolean' },
        },
      },
    },
  })
  findActives(){
    return this.countriesService.findAcitves();
  }
  
  @Roles(Role.SUPER_ADMIN)
  @ApiBearerAuth()
  @Patch(':id/deactivate')
  @ApiOperation({ summary: 'Activar/desactivar país (toggle isActive)' })
  @ApiParam({ name: 'id', description: 'ID del país' })
  @ApiResponse({
    status: 200,
    description: 'Estado actualizado. Retorna UpdateResult { affected }.',
    schema: { type: 'object', properties: { affected: { type: 'number' } } },
  })
  deactivate(
    @Param('id') id: string
  ){
    return this.countriesService.deactivate(id);
  }
}
