import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { DoctorProfile } from '../doctors/entities/doctor-profile.entity';
import { Repository } from 'typeorm';
import { SearchDoctorDto } from './dto/search-doctor.dto';

@Injectable()
export class SearchService {
  constructor(
    @InjectRepository(DoctorProfile)
    private readonly doctorProfileRepo: Repository<DoctorProfile>,
  ) {}

  async search(dto: SearchDoctorDto) {
    const page = dto.page ?? 1;
    const limit = dto.limit ?? 10;
    const offset = (page - 1) * limit;

    const distanceFormula = `
      6371 * acos(
        cos(radians(:lat))
        * cos(radians(location.latitude))
        * cos(radians(location.longitude) - radians(:lng))
        + sin(radians(:lat))
        * sin(radians(location.latitude))
      )
    `;

    const baseQb = this.doctorProfileRepo
      .createQueryBuilder('profile')
      .innerJoin('profile.user', 'user')
      .innerJoin('profile.locations', 'location')
      .leftJoin(
        'profile.reviews',
        'review',
        'review.isApproved = true'
      )
      .leftJoin(
        'profile.subscriptions',
        'sub',
        `
          sub.status = 'ACTIVE'
          AND sub.endsAt > NOW()
        `,
      )
      .leftJoin('profile.avatar', 'avatar')
      .leftJoin('profile.specialties', 'specialty')
      .where('profile.verificationStatus = :status', { status: 'APPROVED' })
      .andWhere('user.isEmailVerified = true')
      .andWhere('user.isBanned = false')
      .select([
        'profile.id AS "profileId"',
        'profile.fullName AS "fullName"',
        'profile.country AS "country"',
        'location.id AS "locationId"',
        'location.latitude AS "latitude"',
        'location.longitude AS "longitude"',
      ])
      .addSelect('COALESCE(AVG(review.rating), 0)', 'avgRating')
      .addSelect(
        `
        CASE
          WHEN sub.id IS NOT NULL THEN 1
          ELSE 0
        END
        `,
        'hasActiveSubscription',
      )
      .addSelect(
        `ARRAY_AGG(DISTINCT specialty.name)`,
        'specialties',
      )
      .addSelect('MAX(avatar.avatar)', 'avatar')
      .addSelect('MAX(avatar.mimeType)', 'mimeType')
      .groupBy('profile.id')
      .addGroupBy('location.id')
      .addGroupBy('sub.id');

      if (dto.specialty) {
        baseQb.andWhere(
          'LOWER(specialty.name) LIKE LOWER(:specialty)',
          { specialty: `%${dto.specialty}%` },
        );
      }

    if (dto.minRating !== undefined) {
      baseQb.andHaving('AVG(review.rating) >= :minRating', {
        minRating: dto.minRating,
      });
    }

    if (dto.latitude && dto.longitude) {
      baseQb
        .addSelect(distanceFormula, 'distance')
        .setParameters({
          lat: dto.latitude,
          lng: dto.longitude,
        })
        .andHaving(`${distanceFormula} <= :radius`, {
          radius: dto.radiusKm ?? 10,
        })
        .orderBy('distance', 'ASC');
    } else {
      baseQb.orderBy('hasActiveSubscription', 'DESC')
        .orderBy('AVG(review.rating)', 'DESC');
    }

    // 🔢 TOTAL (SUBQUERY)
    const totalQb = this.doctorProfileRepo
      .createQueryBuilder()
      .select('COUNT(*)', 'total')
      .from(`(${baseQb.getQuery()})`, 'sub')
      .setParameters(baseQb.getParameters());

    const totalResult = await totalQb.getRawOne();
    const total = Number(totalResult.total);

    // 📄 PAGINACIÓN REAL
    baseQb.limit(limit).offset(offset);

    const data = await baseQb.getRawMany();

    return {
      data,
      meta: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    };
  }



}
