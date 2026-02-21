import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsNumber, IsOptional, IsString } from "class-validator";


export class CreateDoctorLocationDto {
    @ApiProperty({ example: 'Consultorio Norte', description: 'Nombre del consultorio' })
    @IsString()
    name: string;

    @ApiProperty({ example: 'Calle 123 #45-67', description: 'Dirección' })
    @IsString()
    address: string;

    @ApiProperty({ example: 'Bogotá', description: 'Ciudad' })
    @IsString()
    city: string;

    @ApiProperty({ example: 'Colombia', description: 'País' })
    @IsString()
    country: string;

    @ApiProperty({ example: 4.6097, description: 'Latitud' })
    @IsNumber()
    latitude: number;

    @ApiProperty({ example: -74.0817, description: 'Longitud' })
    @IsNumber()
    longitude: number;

    @ApiPropertyOptional({ example: '+5712345678', description: 'Teléfono del consultorio' })
    @IsOptional()
    @IsString()
    phone?: string;

    @ApiPropertyOptional({ example: 'consulta@ejemplo.com', description: 'Email del consultorio' })
    @IsOptional()
    @IsString()
    email?: string;
}