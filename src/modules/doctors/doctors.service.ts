import {
  BadRequestException,
  ConflictException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { In, Repository } from 'typeorm';



import { DoctorProfile } from './entities/doctor-profile.entity';
import { DoctorLocation } from './entities/doctor-location.entity';
import { User } from '../users/entities/user.entity';
import { DoctorDocument } from './entities/doctor-document.entity';
import { CreateDoctorProfileDto } from './dto/create-doctor.dto';
import { Role } from 'src/common/enums/role.enum';
import { DoctorVerificationStatus } from 'src/common/enums/doctor-verification-status.enum';
import { UpdateDoctorProfileDto } from './dto/update-doctor.dto';
import { CreateDoctorLocationDto } from './dto/create-doctor-location.dto';
import { DoctorDocumentStatus } from 'src/common/enums/doctor-document.entity';
import { UploadDoctorDocumentDto } from './dto/upload-doctor-document.dto';
import { VerifyDoctorDto } from '../admin/dto/verify-doctor.dto';
import { DoctorSubscriptionsService } from '../subscriptions/doctor/doctor-subscriptions.service';
import { Specialty } from '../specialties/entities/specialty.entity';
import { DoctorAvatar } from './entities/doctor-avatar.entity';
import { slugifyDoctor } from 'src/common/libs/slugfyDoctor';


@Injectable()
export class DoctorsService {
  constructor(
    @InjectRepository(User)
    private readonly userRepo: Repository<User>,

    @InjectRepository(DoctorProfile)
    private readonly doctorRepo: Repository<DoctorProfile>,

    @InjectRepository(DoctorLocation)
    private readonly locationRepo: Repository<DoctorLocation>,

    private readonly doctorSubscriptionsService: DoctorSubscriptionsService,

    @InjectRepository(DoctorDocument)
    private readonly documentRepo: Repository<DoctorDocument>,

    @InjectRepository(Specialty) 
    private readonly specialtyRepo: Repository<Specialty>,
    
    @InjectRepository(DoctorAvatar) 
    private readonly avatarRepo: Repository<DoctorAvatar>,
  ) {}

  /* ======================================================
   * DOCTOR PROFILE
   ====================================================== */

   async createProfile(userId: string, dto: CreateDoctorProfileDto) {
    // 1. Buscar usuario
    const user = await this.userRepo.findOneBy({ id: userId });
    if (!user) throw new NotFoundException('User not found');
    if (user.role !== Role.DOCTOR) {
      throw new ForbiddenException('User is not a doctor');
    }

    // 2. Verificar si ya existe perfil
    const exists = await this.doctorRepo.findOne({
      where: { user: { id: userId } },
    });
    if (exists) {
      throw new ConflictException('Doctor profile already exists');
    }

    // 3. Buscar las especialidades por los IDs enviados
    const specialties = await this.specialtyRepo.findBy({
      id: In(dto.specialtyIds),
    });

    if (specialties.length !== dto.specialtyIds.length) {
      throw new BadRequestException('Una o más especialidades no existen.');
    }

    if (dto.avatar && dto.mimeType) {
      this.updatePhoto(userId, {
        avatar: dto.avatar,
        mimeType: dto.mimeType
      });
    }

    const slug = await this.generateUniqueDoctorSlug(dto.fullName);

    // 4. Separar los datos del DTO (excluyendo specialtyIds)
    const { specialtyIds, avatar, mimeType, ...profileData } = dto;

    // 5. Crear el perfil y asignar relaciones
    const profile = this.doctorRepo.create({
      ...profileData,
      user,
      slug,
      specialties, // Asignamos las entidades completas, no solo los IDs
      verificationStatus: DoctorVerificationStatus.PENDING,
      rating: 0,
      profileViews: 0, // Ajustado a profileViews según tu entidad anterior
      totalReviews: 0, // Ajustado a totalReviews según tu entidad
    });

    return this.doctorRepo.save(profile);
  }

  async updateProfile(
    userId: string,
    dto: UpdateDoctorProfileDto,
  ): Promise<DoctorProfile> {
    // 1. Buscar perfil (es importante cargar las relaciones si vamos a editarlas, 
    //    pero como vamos a reemplazar el array, no es estrictamente necesario cargarlo para read-only)
    const profile = await this.doctorRepo.findOne({
      where: { user: { id: userId } },
    });

    if (!profile) throw new NotFoundException('Doctor profile not found');

    if (profile.verificationStatus === DoctorVerificationStatus.REJECTED) {
      throw new ForbiddenException('Doctor profile rejected');
    }

    // 2. Manejar actualización de especialidades (si se envían en el DTO)
    if (dto.specialtyIds && dto.specialtyIds.length > 0) {
      const specialties = await this.specialtyRepo.findBy({
        id: In(dto.specialtyIds),
      });
      
      if (specialties.length !== dto.specialtyIds.length) {
        throw new BadRequestException('Una o más especialidades no existen.');
      }
      
      // Reemplazamos las especialidades actuales con las nuevas
      profile.specialties = specialties;
      
      if(profile.slug){
        // Quitamos specialtyIds del DTO para que Object.assign no intente asignarlo a una columna inexistente
        const { specialtyIds, ...dataToUpdate } = dto;
        Object.assign(profile, dataToUpdate);
      }else{
        const slug = await this.generateUniqueDoctorSlug(profile.fullName);
        const data = {
          ...dto,
          slug,
        };
        const { specialtyIds, ...dataToUpdate } = data;
        Object.assign(profile, dataToUpdate)
      }
    } else {
      if(profile.slug){
        // Si no se envían especialidades, solo actualizamos los demás campos
        Object.assign(profile, dto);
      }else{
        const slug = await this.generateUniqueDoctorSlug(profile.fullName);
        const data = {
          ...dto,
          slug,
        };
        Object.assign(profile, data)
      }
    }

    return this.doctorRepo.save(profile);
  }

  async getMyProfile(userId: string) {
    const profile = await this.doctorRepo.findOne({
      where: { user: { id: userId } },
      relations: ['locations', 'documents', 'specialties','avatar'],
    });

    return profile;
  }

  async updatePhoto(userId: string, datos: { avatar: string, mimeType: string }) {
    const doctor = await this.doctorRepo.findOne({
      where: { user: { id: userId } },
    });

    if (!doctor) throw new NotFoundException('Load Photo - Profile Not Found');
    
    const avatar = await this.avatarRepo.findOne({
      where: { doctor: { id: doctor.id }}
    });
    
    if (!avatar) {
      const newAvatar = this.avatarRepo.create({
        avatar: datos.avatar,
        mimeType: datos.avatar,
        doctor
      });

      return this.avatarRepo.save(newAvatar);
    } else {
      return this.avatarRepo.update(avatar.id, {
        avatar: datos.avatar,
        mimeType: datos.mimeType
      });
    }
    
  }

  async incrementProfileViews(doctorId: string) {
    await this.doctorRepo.increment({ id: doctorId }, 'views', 1);
  }

  /* ======================================================
   * DOCTOR LOCATIONS
   ====================================================== */

  async addLocation(userId: string, dto: CreateDoctorLocationDto) {
    const doctor = await this.doctorRepo.findOne({
      where: { user: { id: userId } },
      relations: ['locations'],
    });

    if (!doctor) throw new NotFoundException('Doctor not found');

    if (
      doctor.verificationStatus !== DoctorVerificationStatus.APPROVED
    ) {
      throw new ForbiddenException('Doctor not verified');
    }

    const maxLocations = await this.doctorSubscriptionsService.getLimit(
      doctor.id,
      'maxLocations',
    );

    const count = await this.locationRepo.count({
      where: { doctor: { id: doctor.id } },
    });

    // 🆓 Regla actual: 1 localidad gratuita
    if (doctor.locations.length >= 1) {
      throw new ForbiddenException(
        'Location limit reached. Subscription required.',
      );
    }

    if (count >= maxLocations) {
      throw new ForbiddenException(
        `Tu plan permite máximo ${maxLocations} ubicaciones`,
      );
    }

    const location = this.locationRepo.create({
      ...dto,
      doctor,
      isActive: true,
    });

    return this.locationRepo.save(location);
  }

  async updateLocations(userId: string, id: string, dto: UpdateDoctorProfileDto) {
    const doctor = await this.doctorRepo.findOne({
      where: { user: { id: userId } },
    });

    if (!doctor) throw new NotFoundException('Doctor not found');

    const location = await this.locationRepo.findOne({
      where: {
        id,
        doctor: { id: doctor.id }
      }
    });

    if(!location) throw new NotFoundException('Location Not Found');

    const updateData = Object.assign(location, dto);

    return this.locationRepo.save(updateData)

  }

  async toggleLocation(
    userId: string,
    locationId: string,
    isActive: boolean,
  ) {
    const location = await this.locationRepo.findOne({
      where: {
        id: locationId,
        doctor: { user: { id: userId } },
      },
      relations: ['doctor'],
    });

    if (!location) throw new NotFoundException();

    location.isActive = isActive;
    return this.locationRepo.save(location);
  }

  /* ======================================================
   * DOCTOR DOCUMENTS
   ====================================================== */

  async uploadDocument(
    userId: string,
    dto: UploadDoctorDocumentDto,
  ) {
    const doctor = await this.doctorRepo.findOne({
      where: { user: { id: userId } },
    });

    if (!doctor) throw new NotFoundException();

    const document = this.documentRepo.create({
      ...dto,
      doctor,
      status: DoctorDocumentStatus.PENDING,
    });

    return this.documentRepo.save(document);
  }

  async getMyDocuments(userId: string) {
    const doctor = await this.doctorRepo.findOne({
      where: { user: { id: userId } },
    });

    if (!doctor) throw new NotFoundException();

    return this.documentRepo.find({
      where: { doctor: { id: doctor.id } },
      order: { uploadedAt: 'DESC' },
    });
  }
  
  async getMyLocations(userId: string) {
    const doctor = await this.doctorRepo.findOne({
      where: { user: { id: userId } },
    });

    if (!doctor) throw new NotFoundException();

    return this.locationRepo.find({
      where: { doctor: { id: doctor.id } },
      order: { createdAt: 'DESC' },
      relations: ['schedules']
    });
  }

  /* ======================================================
   * ADMIN SIDE HELPERS
   ====================================================== */

  async reviewDocument(
    documentId: string,
    status: DoctorDocumentStatus,
    adminNotes?: string,
  ) {
    const document = await this.documentRepo.findOne({
      where: { id: documentId },
      relations: ['doctor'],
    });

    if (!document) throw new NotFoundException();

    document.status = status;
    document.adminNotes = adminNotes;
    document.reviewedAt = new Date();

    await this.documentRepo.save(document);

    await this.recalculateDoctorVerification(document.doctor.id);

    return document;
  }

  private async recalculateDoctorVerification(doctorId: string) {
    const documents = await this.documentRepo.find({
      where: { doctor: { id: doctorId } },
    });

    if (!documents.length) return;

    if (
      documents.some(
        doc => doc.status === DoctorDocumentStatus.REJECTED,
      )
    ) {
      await this.doctorRepo.update(doctorId, {
        verificationStatus: DoctorVerificationStatus.REJECTED,
      });
      return;
    }

    const allApproved = documents.every(
      doc => doc.status === DoctorDocumentStatus.APPROVED,
    );

    if (allApproved) {
      await this.doctorRepo.update(doctorId, {
        verificationStatus: DoctorVerificationStatus.APPROVED,
      });
    }
  }

  async verifyDoctor(doctorId: string, dto: VerifyDoctorDto) {
    const doctor = await this.doctorRepo.findOne({
        where: { id: doctorId },
    });
    if (!doctor) throw new NotFoundException('Doctor not found');

    doctor.verificationStatus = dto.isVerified
    ? DoctorVerificationStatus.APPROVED
    : DoctorVerificationStatus.REJECTED;

    doctor.verificationNotes = dto.verificationNotes;
    if (dto.isVerified) {
        doctor.verifiedAt = new Date();
    }  else {
        doctor.verifiedAt = undefined;
    }
    return this.doctorRepo.save(doctor);
  }

  private async generateUniqueDoctorSlug(fullName: string): Promise<string> {
    const baseSlug = slugifyDoctor(fullName);
  
    const rows = await this.doctorRepo
      .createQueryBuilder('doctor')
      .select('doctor.slug')
      .where('doctor.slug = :base OR doctor.slug LIKE :pattern', {
        base: baseSlug,
        pattern: `${baseSlug}-%`,
      })
      .getRawMany<{ slug: string }>();
  
    if (rows.length === 0) {
      return baseSlug;
    }
  
    const usedNumbers = rows.map(r => {
      const match = r.slug.match(/-(\d+)$/);
      return match ? Number(match[1]) : 0;
    });
  
    const next = Math.max(...usedNumbers) + 1;
    return `${baseSlug}-${next}`;
  }
  
  
}
