import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SubscriptionPlan } from './entities/subscription-plan.entity';
import { AdminSubscriptionsController } from './admin/admin-subscriptions.controller';
import { DoctorSubscriptionsController } from './doctor/doctor-subscriptions.controller';
import { AdminSubscriptionsService } from './admin/admin-subscriptions.service';
import { DoctorSubscriptionsService } from './doctor/doctor-subscriptions.service';
import { DoctorSubscription } from './entities/doctor-subscription.entity';
import { DoctorProfile } from '../doctors/entities/doctor-profile.entity';
import { SubscriptionExpirationService } from './subscription-expiration.service';
import { HttpModule } from '@nestjs/axios';
import { CurrencyService } from 'src/common/services/currency.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      SubscriptionPlan, 
      DoctorSubscription, 
      DoctorProfile
    ]),
    HttpModule,
  ],
  controllers: [
    AdminSubscriptionsController, 
    DoctorSubscriptionsController],
  providers: [
    AdminSubscriptionsService, 
    DoctorSubscriptionsService,
    SubscriptionExpirationService,
    CurrencyService
  ],
  exports: [
    DoctorSubscriptionsService
  ]
})
export class SubscriptionsModule {}
