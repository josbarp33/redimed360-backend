import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { DoctorProfile } from '../doctors/entities/doctor-profile.entity';
import { DoctorDocument } from '../doctors/entities/doctor-document.entity';
import { DoctorDocumentStatus } from 'src/common/enums/doctor-document.entity';
import { DoctorVerificationStatus } from 'src/common/enums/doctor-verification-status.enum';
import { Review } from '../reviews/entities/review.entity';


@Injectable()
export class AdminService {
  constructor(
    @InjectRepository(DoctorProfile)
    private readonly doctorRepo: Repository<DoctorProfile>,

    @InjectRepository(DoctorDocument)
    private readonly documentRepo: Repository<DoctorDocument>,

    @InjectRepository(Review)
    private readonly reviewRepo: Repository<Review>,
  ) {}

  /* ============================================
   * DOCUMENT REVIEW
   ============================================ */

  async reviewDoctorDocument(
    documentId: string,
    status: DoctorDocumentStatus,
    adminNotes?: string,
  ) {
    const document = await this.documentRepo.findOne({
      where: { id: documentId },
      relations: ['doctor'],
    });

    if (!document) {
      throw new NotFoundException('Document not found');
    }

    document.status = status;
    document.adminNotes = adminNotes;
    document.reviewedAt = new Date();

    await this.documentRepo.save(document);

    await this.recalculateDoctorVerification(document.doctor.id);

    return document;
  }

  /* ============================================
   * DOCTOR VERIFICATION LOGIC
   ============================================ */

  private async recalculateDoctorVerification(doctorId: string) {
    const documents = await this.documentRepo.find({
      where: { doctor: { id: doctorId } },
    });

    if (!documents.length) return;

    if (
      documents.some(
        d => d.status === DoctorDocumentStatus.REJECTED,
      )
    ) {
      await this.doctorRepo.update(doctorId, {
        verificationStatus: DoctorVerificationStatus.REJECTED,
      });
      return;
    }

    const allApproved = documents.every(
      d => d.status === DoctorDocumentStatus.APPROVED,
    );

    if (allApproved) {
      await this.doctorRepo.update(doctorId, {
        verificationStatus: DoctorVerificationStatus.APPROVED,
      });
    } else {
      await this.doctorRepo.update(doctorId, {
        verificationStatus: DoctorVerificationStatus.PENDING,
      });
    }
  }

  /* ============================================
   * QUERIES FOR ADMIN DASHBOARD
   ============================================ */

  async getDoctorsByStatus(filters: {
    status: DoctorVerificationStatus;
    name?: string;
    page?: number;
    limit?: number;
  }) {
    const { status, name, page = 1, limit = 20 } = filters;

    const qb = this.doctorRepo
      .createQueryBuilder('d')
      .leftJoinAndSelect('d.documents', 'doc')
      .leftJoinAndSelect('d.specialties', 'spec')
      .where('d.verificationStatus = :status', { status })
      .orderBy('d.createdAt', 'DESC');

    if (name?.trim()) {
      qb.andWhere('d.fullName ILIKE :name', { name: `%${name.trim()}%` });
    }

    const skip = (page - 1) * limit;
    qb.skip(skip).take(limit);

    const [items, total] = await qb.getManyAndCount();

    return { items, total, page, limit };
  }

  async getDoctorDocuments(doctorId: string) {
    return this.documentRepo.find({
      where: { doctor: { id: doctorId } },
      order: { uploadedAt: 'DESC' },
    });
  }

  async getPendingReviews() {
    return this.reviewRepo.find({
      where: { isApproved: false },
      relations: ['doctor', 'patient'],
      order: { createdAt: 'DESC' },
    });
  }

  async approveReview(reviewId: string) {
    const review = await this.reviewRepo.findOne({
      where: { id: reviewId },
      relations: ['doctor'],
    });
  
    if (!review) {
      throw new NotFoundException('Review no encontrada');
    }
  
    if (review.isApproved) {
      return { message: 'Review ya estaba aprobada' };
    }
  
    review.isApproved = true;
    await this.reviewRepo.save(review);
  
    await this.recalculateDoctorRating(review.doctor.id);
  
    return { success: true };
  }

  async rejectReview(reviewId: string) {
    const review = await this.reviewRepo.findOne({
      where: { id: reviewId },
      relations: ['doctor'],
    });
  
    if (!review) {
      throw new NotFoundException('Review no encontrada');
    }
  
    review.isApproved = false;
    await this.reviewRepo.save(review);
  
    await this.recalculateDoctorRating(review.doctor.id);
  
    return { success: true };
  }

  private async recalculateDoctorRating(doctorId: string) {
    const { avg, count } = await this.reviewRepo
      .createQueryBuilder('r')
      .select('AVG(r.rating)', 'avg')
      .addSelect('COUNT(r.id)', 'count')
      .where('r.doctorId = :doctorId', { doctorId })
      .andWhere('r.isApproved = true')
      .getRawOne();
  
    await this.doctorRepo.update(doctorId, {
      rating: Number(avg) || 0,
      totalReviews: Number(count),
    });
  }
  
  
  
  
}
