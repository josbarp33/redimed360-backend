import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsEnum, IsNotEmpty, IsString } from 'class-validator';
import { DoctorDocumentStatus } from "src/common/enums/doctor-document.entity";


export class ReviewDoctorDocumentDto {
  @ApiProperty({ enum: DoctorDocumentStatus, description: 'PENDING | APPROVED | REJECTED' })
  @IsEnum(DoctorDocumentStatus)
  status: DoctorDocumentStatus;

  @ApiPropertyOptional({ description: 'Notas del administrador (ej. motivo de rechazo)' })
  @IsNotEmpty()
  @IsString()
  adminNotes?: string;
}
