import { ApiProperty } from '@nestjs/swagger';
import { IsString } from "class-validator";

export class UploadDoctorDocumentDto {
    @ApiProperty({ example: 'LICENSE', description: 'Tipo: LICENSE, CERTIFICATE, ID, etc.' })
    @IsString()
    type: string;
    
    @ApiProperty({ example: 'https://storage.ejemplo.com/doc.pdf', description: 'URL del archivo subido' })
    @IsString()
    fileUrl: string;
}
