import { ApiProperty } from '@nestjs/swagger';
import { IsUUID, ValidateNested, ArrayMinSize } from 'class-validator';
import { Type } from 'class-transformer';
import { CreateScheduleDto } from './create-schedule.dto';

export class BulkCreateScheduleDto {
  @ApiProperty({ example: 'uuid-ubicacion', description: 'ID de la ubicación' })
  @IsUUID()
  locationId: string;

  @ApiProperty({ type: [CreateScheduleDto], description: 'Lista de horarios a crear (mín. 1)' })
  @ValidateNested({ each: true })
  @Type(() => CreateScheduleDto)
  @ArrayMinSize(1)
  schedules: CreateScheduleDto[];
}
