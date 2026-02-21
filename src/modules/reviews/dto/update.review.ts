import { PartialType } from "@nestjs/swagger";
import { CreateReviewDto } from "./create.review";

export class UpdateReviewDto extends PartialType(CreateReviewDto) {}