import { Module } from '@nestjs/common';
import { ReviewsController } from './reviews.controller';
import { ReviewsService } from './reviews.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Review } from './entities/review.entity';
import { DoctorProfile } from '../doctors/entities/doctor-profile.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Review, DoctorProfile])],
  controllers: [ReviewsController],
  providers: [ReviewsService]
})
export class ReviewsModule {}
