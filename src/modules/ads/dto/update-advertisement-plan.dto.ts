import { PartialType } from "@nestjs/mapped-types";
import { CreateAdvertisementPlanDto } from "./create-advertisement-plan.dto";


export class UpdateAdvertisementPlanDto extends PartialType(CreateAdvertisementPlanDto) {}