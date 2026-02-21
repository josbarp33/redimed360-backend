import { IsBoolean, IsNotEmpty, IsOptional, IsString } from "class-validator";

export class CreateSpecialtyDto {
    
    @IsNotEmpty()
    @IsString()
    name:string;

    @IsOptional()
    @IsBoolean()
    isActive?: boolean;

}
