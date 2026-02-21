import { Module } from '@nestjs/common';
import { SearchService } from './search.service';
import { SearchController } from './search.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DoctorProfile } from '../doctors/entities/doctor-profile.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([DoctorProfile]),
  ],
  providers: [SearchService],
  controllers: [SearchController]
})
export class SearchModule {}
