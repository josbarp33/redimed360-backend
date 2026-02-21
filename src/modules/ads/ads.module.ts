import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Advertisement } from './entities/advertisement.entity';
import { AdvertisementPlan } from './entities/advertisement-plan.entity';
import { AdminAdsService } from './admin/admin-ads.service';
import { AdminAdsController } from './admin/admin-ads.controller';
import { DoctorProfile } from '../doctors/entities/doctor-profile.entity';
import { HttpModule } from '@nestjs/axios';
import { CurrencyService } from 'src/common/services/currency.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([Advertisement, AdvertisementPlan, DoctorProfile]),
    HttpModule,
  ],
  controllers: [AdminAdsController],
  providers: [
    AdminAdsService,
    CurrencyService
  ],
  exports: [AdminAdsService]
})
export class AdsModule {}
