import {
  Body,
  Controller,
  Get,
  Param,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBody, ApiParam, ApiQuery, ApiBearerAuth } from '@nestjs/swagger';
import { DoctorsService } from './doctors.service';
import { CreateDoctorLocationDto } from './dto/create-doctor-location.dto';
import { UploadDoctorDocumentDto } from './dto/upload-doctor-document.dto';
import { Roles } from 'src/common/decorators/roles/roles.decorator';
import { Role } from 'src/common/enums/role.enum';
import { CreateDoctorProfileDto } from './dto/create-doctor.dto';
import { UpdateDoctorProfileDto } from './dto/update-doctor.dto';
import { User } from 'src/common/decorators/user/user.decorator';
import { Public } from 'src/common/decorators/public/public.decorator';
import { UpdateDoctorLocationsDto } from './dto/update-doctor-location\'dto';

@ApiTags('Doctors')
@ApiBearerAuth()
@Roles(Role.DOCTOR)
@Controller('doctors')
export class DoctorsController {
  constructor(private readonly doctorsService: DoctorsService) {}

  /* ======================================================
   * PROFILE
   ====================================================== */

  @Post('profile')
  @ApiOperation({ summary: 'Crear perfil de médico' })
  @ApiBody({ type: CreateDoctorProfileDto })
  @ApiResponse({
    status: 201,
    description: 'Perfil creado. Retorna DoctorProfile (id, userId, fullName, bio, licenseNumber, country, yearsOfExperience, verificationStatus, rating, totalReviews, specialties[], createdAt, updatedAt).',
    schema: {
      type: 'object',
      properties: {
        id: { type: 'string', format: 'uuid' },
        userId: { type: 'string' },
        fullName: { type: 'string' },
        bio: { type: 'string' },
        licenseNumber: { type: 'string' },
        country: { type: 'string' },
        yearsOfExperience: { type: 'number' },
        verificationStatus: { type: 'string', enum: ['PENDING', 'APPROVED', 'REJECTED'] },
        rating: { type: 'number' },
        totalReviews: { type: 'number' },
        specialties: { type: 'array', items: { type: 'object', properties: { id: {}, name: {} } } },
        createdAt: { type: 'string', format: 'date-time' },
        updatedAt: { type: 'string', format: 'date-time' },
      },
    },
  })
  @ApiResponse({ status: 400, description: 'Datos inválidos o perfil ya existe' })
  createProfile(
    @User() user,
    @Body() dto: CreateDoctorProfileDto,
  ) {
    return this.doctorsService.createProfile(user.userId, dto);
  }

  @Get('profile/me')
  @ApiOperation({ summary: 'Obtener mi perfil de médico' })
  @ApiResponse({
    status: 200,
    description: 'Perfil del médico autenticado. Incluye specialties[].',
    schema: {
      type: 'object',
      properties: {
        id: { type: 'string', format: 'uuid' },
        userId: { type: 'string' },
        fullName: { type: 'string' },
        bio: { type: 'string' },
        licenseNumber: { type: 'string' },
        country: { type: 'string' },
        yearsOfExperience: { type: 'number' },
        verificationStatus: { type: 'string', enum: ['PENDING', 'APPROVED', 'REJECTED'] },
        rating: { type: 'number' },
        totalReviews: { type: 'number' },
        specialties: { type: 'array', items: { type: 'object', properties: { id: {}, name: {} } } },
        createdAt: { type: 'string', format: 'date-time' },
        updatedAt: { type: 'string', format: 'date-time' },
      },
    },
  })
  @ApiResponse({ status: 404, description: 'Perfil no encontrado' })
  getMyProfile(@User() user) {
    return this.doctorsService.getMyProfile(user.userId);
  }

  @Patch('profile/photo')
  updatePhoto(
    @User() userInfo,
    @Body() data: { avatar: string, mimeType: string }
  ) {
    return this.doctorsService.updatePhoto(userInfo.userId, data);
  }


  

  @Patch('profile')
  @ApiOperation({ summary: 'Actualizar perfil de médico' })
  @ApiBody({ type: UpdateDoctorProfileDto })
  @ApiResponse({
    status: 200,
    description: 'Perfil actualizado. Misma estructura que GET profile/me.',
    schema: {
      type: 'object',
      properties: {
        id: { type: 'string', format: 'uuid' },
        fullName: { type: 'string' },
        bio: { type: 'string' },
        licenseNumber: { type: 'string' },
        country: { type: 'string' },
        yearsOfExperience: { type: 'number' },
        verificationStatus: { type: 'string', enum: ['PENDING', 'APPROVED', 'REJECTED'] },
        rating: { type: 'number' },
        totalReviews: { type: 'number' },
        specialties: { type: 'array', items: { type: 'object', properties: { id: {}, name: {} } } },
        createdAt: { type: 'string', format: 'date-time' },
        updatedAt: { type: 'string', format: 'date-time' },
      },
    },
  })
  @ApiResponse({ status: 404, description: 'Perfil no encontrado' })
  updateProfile(
    @User() user,
    @Body() dto: UpdateDoctorProfileDto,
  ) {
    return this.doctorsService.updateProfile(user.userId, dto);
  }


  /* ======================================================
   * LOCATIONS
   ====================================================== */

  @Post('locations')
  @ApiOperation({ summary: 'Agregar ubicación de consultorio' })
  @ApiBody({ type: CreateDoctorLocationDto })
  @ApiResponse({
    status: 201,
    description: 'Ubicación creada. Retorna DoctorLocation.',
    schema: {
      type: 'object',
      properties: {
        id: { type: 'string', format: 'uuid' },
        name: { type: 'string' },
        address: { type: 'string' },
        city: { type: 'string' },
        country: { type: 'string' },
        latitude: { type: 'number' },
        longitude: { type: 'number' },
        phone: { type: 'string', nullable: true },
        email: { type: 'string', nullable: true },
        isActive: { type: 'boolean' },
        createdAt: { type: 'string', format: 'date-time' },
      },
    },
  })
  @ApiResponse({ status: 400, description: 'Datos inválidos' })
  addLocation(
    @User() user,
    @Body() dto: CreateDoctorLocationDto,
  ) {
    return this.doctorsService.addLocation(user.userId, dto);
  }

  @Patch('locations/:id/toggle')
  @ApiOperation({ summary: 'Activar/desactivar ubicación' })
  @ApiParam({ name: 'id', description: 'ID de la ubicación' })
  @ApiQuery({ name: 'active', type: Boolean, description: 'true = activa, false = inactiva' })
  @ApiResponse({
    status: 200,
    description: 'Ubicación actualizada. Misma estructura que POST locations.',
    schema: {
      type: 'object',
      properties: {
        id: { type: 'string', format: 'uuid' },
        name: { type: 'string' },
        address: { type: 'string' },
        city: { type: 'string' },
        country: { type: 'string' },
        latitude: { type: 'number' },
        longitude: { type: 'number' },
        isActive: { type: 'boolean' },
        createdAt: { type: 'string', format: 'date-time' },
      },
    },
  })
  @ApiResponse({ status: 404, description: 'Ubicación no encontrada' })
  toggleLocation(
    @User() user,
    @Param('id') locationId: string,
    @Query('active') active: boolean,
  ) {
    return this.doctorsService.toggleLocation(
      user.userId,
      locationId,
      active,
    );
  }

  @Patch('/locations/:id')
  @ApiOperation({ summary: 'Activar/desactivar ubicación' })
  @ApiParam({ name: 'id', description: 'ID de la ubicación' })
  @ApiBody({ type: UpdateDoctorLocationsDto })
  updateLocations(
    @User() user,
    @Param('id') id: string,
    @Body() dto: UpdateDoctorLocationsDto
  ){
    return this.doctorsService.updateLocations(user.userId, id, dto);
  }

  /* ======================================================
   * DOCUMENTS
   ====================================================== */

  @Post('documents')
  @ApiOperation({ summary: 'Subir documento (licencia, certificado, etc.)' })
  @ApiBody({ type: UploadDoctorDocumentDto })
  @ApiResponse({
    status: 201,
    description: 'Documento registrado. Retorna DoctorDocument.',
    schema: {
      type: 'object',
      properties: {
        id: { type: 'string', format: 'uuid' },
        type: { type: 'string', example: 'LICENSE' },
        fileUrl: { type: 'string' },
        status: { type: 'string', enum: ['PENDING', 'APPROVED', 'REJECTED'] },
        uploadedAt: { type: 'string', format: 'date-time' },
        reviewedAt: { type: 'string', format: 'date-time' },
      },
    },
  })
  @ApiResponse({ status: 400, description: 'Datos inválidos' })
  uploadDocument(
    @User() user,
    @Body() dto: UploadDoctorDocumentDto,
  ) {
    return this.doctorsService.uploadDocument(user.userId, dto);
  }

  @Get('documents/me')
  @ApiOperation({ summary: 'Obtener mis documentos' })
  @ApiResponse({
    status: 200,
    description: 'Lista de documentos del médico. Array de DoctorDocument.',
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
  getMyDocuments(@User() user) {
    return this.doctorsService.getMyDocuments(user.userId);
  }
  
  
  @Get('locations/me')
  @ApiOperation({ summary: 'Obtener mis Localidades' })
  @ApiResponse({
    status: 200,
    description: 'Lista de localidades del médico. Array de DoctorDocument.',
  })
  getMyLocations(@User() user) {
    return this.doctorsService.getMyLocations(user.userId);
  }
}