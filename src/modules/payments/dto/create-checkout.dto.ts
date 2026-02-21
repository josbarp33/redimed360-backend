import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

export class CreateCheckoutDto {
  @ApiProperty({ example: 'uuid-plan', description: 'ID del plan de suscripción' })
  @IsNotEmpty()
  @IsString()
  planId: string;
}
