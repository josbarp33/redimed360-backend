import { ApiProperty } from "@nestjs/swagger";
import { IsEnum, IsString } from "class-validator";
import { AdStatus } from "src/common/enums/ad-status.enum";
import { AdsType } from "src/common/enums/ads-type.enum";


export class CreateAdsDto {
    
    @ApiProperty({ example: 'Promocion de jornada', description: 'Tituilo de la publicidad contratada' })
    @IsString()
    title: string;
    
    @ApiProperty({ example: 'https://storage.ejemplo.com/banner.jpg', description: 'URL del archivo subido banner publicitario' })
    @IsString()
    imageUrl: string;
    
    @ApiProperty({ example: 'https://redimed360.com/doctor/dasd12qdeq2/profile', description: 'URL del archivo subido banner publicitario' })
    @IsString()
    redirectUrl: string;
    
    @ApiProperty({ example: 'PENDING', description: 'Estatus de la publicidad' })
    @IsEnum(AdStatus)
    status: AdStatus;
    
    @ApiProperty({ example: '123ASD', description: 'Id del Plan adquirido' })
    @IsString()
    planAdsId: string;
}