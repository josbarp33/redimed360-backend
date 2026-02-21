import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DoctorsController } from './doctors.controller';
import { DoctorsService } from './doctors.service';
import { DoctorProfile } from './entities/doctor-profile.entity';
import { DoctorLocation } from './entities/doctor-location.entity';
import { DoctorDocument } from './entities/doctor-document.entity';
import { User } from '../users/entities/user.entity';
import { SubscriptionsModule } from '../subscriptions/subscriptions.module';
import { Specialty } from '../specialties/entities/specialty.entity';
import { DoctorAvatar } from './entities/doctor-avatar.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      DoctorProfile, 
      DoctorLocation, 
      DoctorDocument,
      DoctorAvatar, 
      User,
      Specialty
    ]),
    SubscriptionsModule,
  ],
  controllers: [DoctorsController],
  providers: [DoctorsService],
  exports: [DoctorsService],
})
export class DoctorsModule {}
