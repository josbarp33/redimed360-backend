import {
  Body,
  Controller,
  Get,
  Param,
  Patch,
  Query,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBody, ApiParam, ApiQuery, ApiBearerAuth } from '@nestjs/swagger';
import { AdminService } from './admin.service';
import { ReviewDoctorDocumentDto } from './dto/review-doctor-document.dto';
import { GetDoctorsByStatusQueryDto } from './dto/get-doctors-by-status-query.dto';
import { ReviewActionResponseDto } from './dto/review-action-response.dto';
import { Roles } from 'src/common/decorators/roles/roles.decorator';
import { Role } from 'src/common/enums/role.enum';
import { DoctorVerificationStatus } from 'src/common/enums/doctor-verification-status.enum';

@ApiTags('Admin')
@ApiBearerAuth()
@Roles(Role.SUPER_ADMIN)
@Controller('admin')
export class AdminController {
  constructor(private readonly adminService: AdminService) {}

  /* ============================================
   * DOCUMENT REVIEW
   ============================================ */

  @Patch('doctor-documents/:id/review')
  @ApiOperation({ summary: 'Revisar documento de médico (aprobar/rechazar)' })
  @ApiParam({ name: 'id', description: 'ID del documento' })
  @ApiBody({ type: ReviewDoctorDocumentDto })
  @ApiResponse({
    status: 200,
    description: 'Documento actualizado. Retorna DoctorDocument (id, type, fileUrl, status, adminNotes, reviewedAt).',
    schema: {
      type: 'object',
      properties: {
        id: { type: 'string', format: 'uuid' },
        type: { type: 'string' },
        fileUrl: { type: 'string' },
        status: { type: 'string', enum: ['PENDING', 'APPROVED', 'REJECTED'] },
        adminNotes: { type: 'string', nullable: true },
        reviewedAt: { type: 'string', format: 'date-time' },
      },
    },
  })
  @ApiResponse({ status: 404, description: 'Documento no encontrado' })
  reviewDoctorDocument(
    @Param('id') documentId: string,
    @Body() dto: ReviewDoctorDocumentDto,
  ) {
    return this.adminService.reviewDoctorDocument(
      documentId,
      dto.status,
      dto.adminNotes,
    );
  }

  /* ============================================
   * DASHBOARD
   ============================================ */

  @Get('doctors')
  @ApiOperation({
    summary: 'Listar médicos por estado de verificación',
    description: 'Paginado y filtrado por nombre (parcial, case-insensitive). Respuesta: { items, total, page, limit }.',
  })
  @ApiQuery({ name: 'status', enum: DoctorVerificationStatus, description: 'PENDING | APPROVED | REJECTED' })
  @ApiQuery({ name: 'name', required: false, description: 'Filtrar por nombre (parcial)' })
  @ApiQuery({ name: 'page', required: false, type: Number, example: 1 })
  @ApiQuery({ name: 'limit', required: false, type: Number, example: 20, description: 'Máx. 50' })
  @ApiResponse({
    status: 200,
    description: 'Lista paginada de médicos. items incluye documents[] y specialties[].',
    schema: {
      type: 'object',
      properties: {
        items: {
          type: 'array',
          description: 'Médicos con relations documents y specialties',
          items: {
            type: 'object',
            properties: {
              id: { type: 'string', format: 'uuid' },
              fullName: { type: 'string' },
              verificationStatus: { type: 'string', enum: ['PENDING', 'APPROVED', 'REJECTED'] },
              documents: { type: 'array', items: { type: 'object' } },
              specialties: { type: 'array', items: { type: 'object', properties: { id: {}, name: {} } } },
            },
          },
        },
        total: { type: 'number', description: 'Total de registros' },
        page: { type: 'number', description: 'Página actual' },
        limit: { type: 'number', description: 'Registros por página' },
      },
    },
  })
  getDoctorsByStatus(@Query() query: GetDoctorsByStatusQueryDto) {
    return this.adminService.getDoctorsByStatus({
      status: query.status,
      name: query.name,
      page: query.page,
      limit: query.limit,
    });
  }

  @Get('doctors/:id/documents')
  @ApiOperation({ summary: 'Obtener documentos de un médico' })
  @ApiParam({ name: 'id', description: 'ID del médico' })
  @ApiResponse({
    status: 200,
    description: 'Lista de documentos del médico. Array de DoctorDocument (id, type, fileUrl, status, adminNotes, uploadedAt, reviewedAt).',
    schema: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          id: { type: 'string', format: 'uuid' },
          type: { type: 'string' },
          fileUrl: { type: 'string' },
          status: { type: 'string', enum: ['PENDING', 'APPROVED', 'REJECTED'] },
          adminNotes: { type: 'string', nullable: true },
          uploadedAt: { type: 'string', format: 'date-time' },
          reviewedAt: { type: 'string', format: 'date-time' },
        },
      },
    },
  })
  @ApiResponse({ status: 404, description: 'Médico no encontrado' })
  getDoctorDocuments(@Param('id') doctorId: string) {
    return this.adminService.getDoctorDocuments(doctorId);
  }

  @Get('reviews/pending')
  @ApiOperation({ summary: 'Obtener reseñas pendientes de moderación' })
  @ApiResponse({
    status: 200,
    description: 'Lista de reseñas pendientes (isApproved: false). Incluye doctor y patient.',
    schema: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          id: { type: 'string', format: 'uuid' },
          rating: { type: 'number' },
          comment: { type: 'string', nullable: true },
          isApproved: { type: 'boolean' },
          doctor: { type: 'object' },
          patient: { type: 'object' },
          createdAt: { type: 'string', format: 'date-time' },
        },
      },
    },
  })
  getPendingReviews() {
    return this.adminService.getPendingReviews();
  }

  @Patch('reviews/:id/approve')
  @ApiOperation({ summary: 'Aprobar reseña' })
  @ApiParam({ name: 'id', description: 'ID de la reseña' })
  @ApiResponse({
    status: 200,
    description: 'Reseña aprobada. Retorna { success: true } o { message } si ya estaba aprobada.',
    type: ReviewActionResponseDto,
  })
  @ApiResponse({ status: 404, description: 'Reseña no encontrada' })
  approveReview(@Param('id') id: string) {
    return this.adminService.approveReview(id);
  }

  @Patch('reviews/:id/reject')
  @ApiOperation({ summary: 'Rechazar reseña' })
  @ApiParam({ name: 'id', description: 'ID de la reseña' })
  @ApiResponse({
    status: 200,
    description: 'Reseña rechazada. Retorna { success: true }.',
    type: ReviewActionResponseDto,
  })
  @ApiResponse({ status: 404, description: 'Reseña no encontrada' })
  rejectReview(@Param('id') id: string) {
    return this.adminService.rejectReview(id);
  }
}
