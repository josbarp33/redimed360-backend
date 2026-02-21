import { Controller, Get, Query } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { SearchDoctorDto } from './dto/search-doctor.dto';
import { SearchDoctorsResponseDto } from './dto/search-doctor-result.dto';
import { SearchService } from './search.service';
import { Public } from 'src/common/decorators/public/public.decorator';

@ApiTags('Search')
@Controller('search')
export class SearchController {
  constructor(private readonly searchService: SearchService) {}

  @Get('doctors')
  @Public()
  @ApiOperation({ summary: 'Buscar médicos por especialidad, ubicación, rating y paginación' })
  @ApiResponse({
    status: 200,
    description: 'Lista paginada de médicos. data[] incluye profileId, fullName, specialty, country, locationId, lat/lng, avgRating, hasActiveSubscription; opcionalmente distance si se envió lat/lng.',
    type: SearchDoctorsResponseDto,
  })
  searchDoctors(@Query() dto: SearchDoctorDto) {
    return this.searchService.search(dto);
  }
}

