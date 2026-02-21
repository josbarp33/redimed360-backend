import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Payment } from './entities/payment.entity';
import { PaymentMethod } from './entities/payment-method.entity';
import { AdminPaymentMethodsController } from './admin/admin-payment-methods.controller';
import { AdminPaymentMethodsService } from './admin/admin-payment-methods.service';
import { AdminPaymentsController } from './admin/admin-payments.controller';
import { AdminPaymentsService } from './admin/admin-payments.service';
import { AdminPaymentReportsController } from './admin/admin-payment-reports.controller';
import { AdminPaymentReportsService } from './admin/admin-payment-reports.service';
import { DoctorPaymentsController } from './doctor/doctor-payments.controller';
import { DoctorPaymentsService } from './doctor/doctor-payments.service';
import { StripeWebhookController } from './webhook/stripe-webhook.controller';
import { StripeWebhookService } from './webhook/stripe-webhook.service';
import { SubscriptionsModule } from '../subscriptions/subscriptions.module';
import { SubscriptionPlan } from '../subscriptions/entities/subscription-plan.entity';
import { DoctorProfile } from '../doctors/entities/doctor-profile.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Payment,
      PaymentMethod,
      SubscriptionPlan,
      DoctorProfile,
    ]),
    SubscriptionsModule,
  ],
  controllers: [
    AdminPaymentMethodsController,
    AdminPaymentsController,
    AdminPaymentReportsController,
    DoctorPaymentsController,
    StripeWebhookController,
  ],
  providers: [
    AdminPaymentMethodsService,
    AdminPaymentsService,
    AdminPaymentReportsService,
    DoctorPaymentsService,
    StripeWebhookService,
  ],
  exports: [AdminPaymentReportsService],
})
export class PaymentsModule {}
