import { IsBoolean, IsOptional, IsString } from "class-validator";

export class VerifyDoctorDto {
    @IsBoolean()
    isVerified: boolean;

    @IsOptional()
    @IsString()
    verificationNotes?: string;
}
