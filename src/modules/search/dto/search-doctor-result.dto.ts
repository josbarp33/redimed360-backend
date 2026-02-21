import { ApiProperty } from '@nestjs/swagger';

/**
 * Un ítem de la búsqueda de médicos (GET /search/doctors).
 * Incluye datos del perfil, ubicación y métricas.
 */
export class SearchDoctorItemDto {
  @ApiProperty({ example: 'uuid-profile', description: 'ID del perfil del médico' })
  profileId: string;

  @ApiProperty({ example: 'Dr. Juan Pérez', description: 'Nombre completo' })
  fullName: string;

  @ApiProperty({ example: 'Cardiología', description: 'Especialidad (si aplica)' })
  specialty?: string;

  @ApiProperty({ example: 'Colombia', description: 'País' })
  country: string;

  @ApiProperty({ example: 'uuid-location', description: 'ID de la ubicación' })
  locationId: string;

  @ApiProperty({ example: 4.6097, description: 'Latitud' })
  latitude: number;

  @ApiProperty({ example: -74.0817, description: 'Longitud' })
  longitude: number;

  @ApiProperty({ example: 4.5, description: 'Rating promedio (0-5)' })
  avgRating: number;

  @ApiProperty({ example: 1, description: '1 = tiene suscripción activa, 0 = no' })
  hasActiveSubscription: number;

  @ApiProperty({
    example: 2.3,
    description: 'Distancia en km (solo si se envió latitude/longitude)',
    required: false,
  })
  distance?: number;
}

export class SearchDoctorsMetaDto {
  @ApiProperty({ example: 1 })
  page: number;
  @ApiProperty({ example: 10 })
  limit: number;
  @ApiProperty({ example: 42 })
  total: number;
  @ApiProperty({ example: 5 })
  totalPages: number;
}

/**
 * Respuesta de GET /search/doctors.
 */
export class SearchDoctorsResponseDto {
  @ApiProperty({ type: [SearchDoctorItemDto], description: 'Médicos que coinciden con los criterios' })
  data: SearchDoctorItemDto[];

  @ApiProperty({ type: SearchDoctorsMetaDto, description: 'Metadatos de paginación' })
  meta: SearchDoctorsMetaDto;
}
