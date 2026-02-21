import { ApiProperty } from '@nestjs/swagger';
import { IsArray, IsNumber, IsOptional, IsString, IsUUID } from "class-validator";

export class CreateDoctorProfileDto {
  @ApiProperty({ 
    example: ['uuid-specialty-1', 'uuid-specialty-2'], 
    description: 'Lista de IDs de especialidades médicas' 
  })
  @IsArray()
  @IsString({ each: true }) // Valida que cada elemento del array sea string
  @IsUUID('4', { each: true }) // Valida que sean UUIDs (opcional pero recomendado)
  specialtyIds: string[];

  @ApiProperty({ example: 'Dr. Juan Pérez', description: 'Nombre completo' })
  @IsString()
  fullName: string;

  @ApiProperty({ example: 'Médico con 15 años de experiencia...', description: 'Biografía' })
  @IsString()
  bio: string;
  
  @ApiProperty({ example: 'cadena Base64', description: 'Foto de perfil' })
  @IsOptional()
  @IsString()
  avatar?: string;
  
  @ApiProperty({ example: 'image/png', description: 'tipo de imagen' })
  @IsOptional()
  @IsString()
  mimeType?: string;

  @ApiProperty({ example: 'LIC-12345', description: 'Número de licencia' })
  @IsString()
  licenseNumber: string;

  @ApiProperty({ example: 'Colombia', description: 'País' })
  @IsString()
  country: string;

  @ApiProperty({ example: 10, description: 'Años de experiencia' })
  @IsNumber()
  yearsOfExperience: number;
}
