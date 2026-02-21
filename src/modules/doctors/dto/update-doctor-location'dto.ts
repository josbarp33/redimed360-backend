import { PartialType } from "@nestjs/mapped-types";
import { CreateDoctorLocationDto } from "./create-doctor-location.dto";


export class UpdateDoctorLocationsDto extends PartialType(CreateDoctorLocationDto) {}