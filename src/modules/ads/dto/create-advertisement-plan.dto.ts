import { ApiProperty } from "@nestjs/swagger";
import { IsEnum, IsNotEmpty, IsNumber, IsString } from "class-validator";
import { AdsType } from "src/common/enums/ads-type.enum";

export class CreateAdvertisementPlanDto {

    @ApiProperty({ example: 'Banner Principal', description: 'Nombre del plan de publicidad' })
    @IsNotEmpty()
    @IsString()
    name: string;
    
    @ApiProperty({ example: 'Destacado en la home principal', description: 'Descripcion del plan de publicidad' })
    @IsNotEmpty()
    @IsString()
    description: string;
    
    @ApiProperty({ example: 'PRIMARY', description: 'Tipo del plan de publicidad (PRIMARY, SECONDARY. SPOTLIGHT)' })
    @IsEnum(AdsType)
    type: AdsType;
    
    @ApiProperty({ example: '7', description: 'Dias de Duracion de la Publicidad' })
    @IsNotEmpty()
    @IsNumber()
    quantityDays: number;
    
    @ApiProperty({ example: '10', description: 'Precio del plan de Publicidad' })
    @IsNotEmpty()
    @IsNumber()
    price: number;

}