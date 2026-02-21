import { Module } from '@nestjs/common';
import { UsersController } from './users.controller';
import { UsersService } from './users.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './entities/user.entity';
import { PatientProfile } from './entities/patient-profile.entity';
import { DoctorProfile } from '../doctors/entities/doctor-profile.entity';

@Module({
  imports: [TypeOrmModule.forFeature([User, PatientProfile, DoctorProfile])],
  controllers: [UsersController],
  providers: [UsersService]
})
export class UsersModule {}
