import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsNotEmpty, IsNumber, IsOptional, IsString } from "class-validator";

export class CreatePlanDto {
    @ApiProperty({ example: 'BASIC', description: 'Código único del plan' })
    @IsNotEmpty()
    @IsString()
    code: string;

    @ApiProperty({ example: 'Plan Básico', description: 'Nombre del plan' })
    @IsNotEmpty()
    @IsString()
    name: string;

    @ApiProperty({ example: 'Incluye perfil y búsqueda básica', description: 'Descripción' })
    @IsNotEmpty()
    @IsString()
    description: string;

    @ApiProperty({ example: 29900, description: 'Precio en moneda local' })
    @IsNotEmpty()
    @IsNumber()
    price: number;

    @ApiProperty({ example: 30, description: 'Duración en días' })
    @IsNotEmpty()
    @IsNumber()
    durationInDays: number;

    @ApiPropertyOptional({ description: 'Aparecer destacado en búsqueda' })
    @IsOptional()
    featuredInSearch?: boolean;

    @ApiPropertyOptional({ description: 'Perfil resaltado' })
    @IsOptional()
    highlightedProfile?: boolean;

    @ApiPropertyOptional({ description: 'Puede recibir reseñas' })
    @IsOptional()
    canReceiveReviews?: boolean;

    @ApiPropertyOptional({ description: 'Puede responder reseñas' })
    @IsOptional()
    canReplyReviews?: boolean;

    @ApiPropertyOptional({ description: 'Acceso a analytics' })
    @IsOptional()
    canSeeAnalytics?: boolean;

    @ApiPropertyOptional({ description: 'Soporte prioritario' })
    @IsOptional()
    prioritySupport?: boolean;
    
    @ApiPropertyOptional({ description: 'Máximo de ubicaciones' })
    @IsOptional()
    @IsNumber()
    maxLocations?: number;

    @ApiPropertyOptional({ description: 'Máx. citas por mes' })
    @IsOptional()
    @IsNumber()
    maxAppointmentsPerMonth?: number;

    @ApiPropertyOptional({ description: 'Puntuación extra en búsqueda' })
    @IsOptional()
    @IsNumber()
    profileBoostScore?: number;
}
  