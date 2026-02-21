import { Injectable, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import Stripe from 'stripe';
import { Payment } from '../entities/payment.entity';
import { PaymentStatus } from 'src/common/enums/payment-status.enum';
import { DoctorSubscriptionsService } from 'src/modules/subscriptions/doctor/doctor-subscriptions.service';

@Injectable()
export class StripeWebhookService {
  private readonly logger = new Logger(StripeWebhookService.name);

  constructor(
    @InjectRepository(Payment)
    private paymentRepo: Repository<Payment>,
    private doctorSubService: DoctorSubscriptionsService,
  ) {}

  async handleCheckoutSessionCompleted(session: Stripe.Checkout.Session) {
    const paymentId = session.metadata?.paymentId as string | undefined;
    if (!paymentId) {
      this.logger.warn('checkout.session.completed sin metadata.paymentId');
      return;
    }

    const payment = await this.paymentRepo.findOne({
      where: { id: paymentId },
      relations: ['doctor', 'plan', 'paymentMethod'],
    });

    if (!payment) {
      this.logger.warn(`Payment ${paymentId} no encontrado`);
      return;
    }

    if (payment.status !== PaymentStatus.PENDING) {
      this.logger.log(`Payment ${paymentId} ya procesado: ${payment.status}`);
      return;
    }

    if (session.payment_status !== 'paid') {
      this.logger.warn(`Session ${session.id} payment_status=${session.payment_status}, no se activa membresía`);
      payment.status = PaymentStatus.FAILED;
      payment.metadata = { ...payment.metadata, stripePaymentStatus: session.payment_status };
      await this.paymentRepo.save(payment);
      return;
    }

    const sub = await this.doctorSubService.activateSubscription(
      payment.doctor.id,
      payment.plan.id,
      Number(payment.amount),
    );

    payment.status = PaymentStatus.COMPLETED;
    payment.processedAt = new Date();
    payment.externalId = (typeof session.payment_intent === 'string' ? session.payment_intent : session.payment_intent?.id) || session.id;
    payment.doctorSubscription = sub;
    payment.metadata = { ...payment.metadata, stripeSessionId: session.id };
    await this.paymentRepo.save(payment);

    this.logger.log(`Membresía activada para payment ${paymentId}, subscription ${sub.id}`);
  }
}
