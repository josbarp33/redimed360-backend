import { Module } from '@nestjs/common';
import { SchedulesController } from './schedules.controller';
import { SchedulesService } from './schedules.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Schedule } from './entities/schedule.entity';
import { DoctorLocation } from '../doctors/entities/doctor-location.entity';
import { DoctorProfile } from '../doctors/entities/doctor-profile.entity';
import { User } from '../users/entities/user.entity';

@Module({
  imports: [TypeOrmModule.forFeature([
    Schedule,
    DoctorLocation, 
    DoctorProfile,
    User,
  ])],
  controllers: [SchedulesController],
  providers: [SchedulesService]
})
export class SchedulesModule {}
