import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from "class-validator";

export class SubscribeDto {
    @ApiProperty({ example: 'uuid-del-plan', description: 'ID del plan a suscribirse' })
    @IsNotEmpty()
    @IsString()
    planId: string;
}


  