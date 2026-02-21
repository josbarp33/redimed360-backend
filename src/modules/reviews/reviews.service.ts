import { BadRequestException, ForbiddenException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Review } from './entities/review.entity';
import { Repository } from 'typeorm';
import { DoctorProfile } from '../doctors/entities/doctor-profile.entity';
import { User } from '../users/entities/user.entity';
import { CreateReviewDto } from './dto/create.review';
import { UpdateReviewDto } from './dto/update.review';
import { DoctorVerificationStatus } from 'src/common/enums/doctor-verification-status.enum';

@Injectable()
export class ReviewsService {

    constructor(
    @InjectRepository(Review)
    private readonly reviewRepo: Repository<Review>,

    @InjectRepository(DoctorProfile)
    private readonly doctorRepo: Repository<DoctorProfile>,
  ) {}

  async create(
        doctorId: string,
        patient: User,
        dto: CreateReviewDto,
    ) {
        const doctor = await this.doctorRepo.findOne({
            where: { id: doctorId, verificationStatus: DoctorVerificationStatus.APPROVED },
        });

        if (!doctor) {
            throw new BadRequestException('Doctor no disponible');
        }

        const existing = await this.reviewRepo.findOne({
            where: {
            doctor: { id: doctorId },
            patient: { id: patient.id },
            },
        });

        if (existing) {
            throw new BadRequestException('Ya dejaste una reseña');
        }

        const review = this.reviewRepo.create({
            doctor,
            patient,
            rating: dto.rating,
            comment: dto.comment,
            isApproved: true, // o false si quieres moderación
        });

        await this.reviewRepo.save(review);
        await this.recalculateDoctorRating(doctorId);

        return review;
    }

    async update(
        reviewId: string,
        patient: User,
        dto: UpdateReviewDto,
    ) {
        const review = await this.reviewRepo.findOne({
            where: { id: reviewId },
            relations: ['patient', 'doctor'],
        });

        if (!review || review.patient.id !== patient.id) {
            throw new ForbiddenException();
        }

        Object.assign(review, dto);
        await this.reviewRepo.save(review);

        await this.recalculateDoctorRating(review.doctor.id);

        return review;
    }

    async remove(reviewId: string, patient: User) {
        const review = await this.reviewRepo.findOne({
            where: { id: reviewId },
            relations: ['patient', 'doctor'],
        });

        if (!review || review.patient.id !== patient.id) {
            throw new ForbiddenException();
        }

        await this.reviewRepo.remove(review);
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
