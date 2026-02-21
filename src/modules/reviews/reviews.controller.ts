import { Body, Controller, Delete, Param, Patch, Post } from "@nestjs/common";
import { ApiTags, ApiOperation, ApiResponse, ApiBody, ApiParam, ApiBearerAuth } from "@nestjs/swagger";
import { Roles } from "src/common/decorators/roles/roles.decorator";
import { Role } from "src/common/enums/role.enum";
import { ReviewsService } from "./reviews.service";
import { CreateReviewDto } from "./dto/create.review";
import { UpdateReviewDto } from "./dto/update.review";
import { User } from "src/common/decorators/user/user.decorator";
import { RequirePlanFeature } from "src/common/decorators/doctor/require-plan-feature.decorator";
import { SuccessResponseDto } from "src/common/dto";

@ApiTags('Reviews')
@ApiBearerAuth()
@Roles(Role.PATIENT)
@Controller('reviews')
export class ReviewsController {
    constructor(private readonly service: ReviewsService) {}
    
    @Post(':doctorId')
    @RequirePlanFeature('canReceiveReviews')
    @ApiOperation({ summary: 'Crear reseña para un médico' })
    @ApiParam({ name: 'doctorId', description: 'ID del médico' })
    @ApiBody({ type: CreateReviewDto })
    @ApiResponse({
        status: 201,
        description: 'Reseña creada. Retorna Review (id, rating, comment, isApproved, doctor, patient, createdAt, updatedAt).',
        schema: {
            type: 'object',
            properties: {
                id: { type: 'string', format: 'uuid' },
                rating: { type: 'number' },
                comment: { type: 'string', nullable: true },
                isApproved: { type: 'boolean' },
                createdAt: { type: 'string', format: 'date-time' },
                updatedAt: { type: 'string', format: 'date-time' },
            },
        },
    })
    @ApiResponse({ status: 400, description: 'Datos inválidos, plan del médico sin reseñas o ya existe reseña tuya' })
    @ApiResponse({ status: 404, description: 'Médico no encontrado' })
    create(
        @Param('doctorId') doctorId: string,
        @User() patient,
        @Body() dto: CreateReviewDto,
    ) {
        return this.service.create(doctorId, patient, dto);
    }

    @Patch(':id')
    @ApiOperation({ summary: 'Actualizar reseña propia' })
    @ApiParam({ name: 'id', description: 'ID de la reseña' })
    @ApiBody({ type: UpdateReviewDto })
    @ApiResponse({
        status: 200,
        description: 'Reseña actualizada. Misma estructura que POST.',
        schema: {
            type: 'object',
            properties: {
                id: { type: 'string', format: 'uuid' },
                rating: { type: 'number' },
                comment: { type: 'string', nullable: true },
                isApproved: { type: 'boolean' },
                createdAt: { type: 'string', format: 'date-time' },
                updatedAt: { type: 'string', format: 'date-time' },
            },
        },
    })
    @ApiResponse({ status: 403, description: 'No autorizado para editar esta reseña' })
    @ApiResponse({ status: 404, description: 'Reseña no encontrada' })
    update(
        @Param('id') id: string,
        @User() patient,
        @Body() dto: UpdateReviewDto,
    ) {
        return this.service.update(id, patient, dto);
    }

    @Delete(':id')
    @ApiOperation({ summary: 'Eliminar reseña propia' })
    @ApiParam({ name: 'id', description: 'ID de la reseña' })
    @ApiResponse({
        status: 200,
        description: 'Reseña eliminada. Retorna { success: true }.',
        type: SuccessResponseDto,
    })
    @ApiResponse({ status: 403, description: 'No autorizado para eliminar esta reseña' })
    @ApiResponse({ status: 404, description: 'Reseña no encontrada' })
    remove(
        @Param('id') id: string,
        @User() patient,
    ) {
        return this.service.remove(id, patient);
    }
}
