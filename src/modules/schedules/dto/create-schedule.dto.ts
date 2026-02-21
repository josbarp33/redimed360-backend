import { ApiProperty } from '@nestjs/swagger';
import { IsInt, IsString, Min, Max, IsOptional } from 'class-validator';

export class CreateScheduleDto {
  @IsOptional()
  id?: string;


  @ApiProperty({ example: 1, minimum: 0, maximum: 6, description: 'Día: 0=Domingo, 1=Lunes, ..., 6=Sábado' })
  @IsInt()
  @Min(0)
  @Max(6)
  dayOfWeek: number;

  @ApiProperty({ example: '09:00', description: 'Hora inicio (HH:mm)' })
  @IsString()
  startTime: string;

  @ApiProperty({ example: '17:00', description: 'Hora fin (HH:mm)' })
  @IsString()
  endTime: string;
}
