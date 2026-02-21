import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import Stripe from 'stripe';
import { Payment } from '../entities/payment.entity';
import { PaymentMethod } from '../entities/payment-method.entity';
import { PaymentStatus } from 'src/common/enums/payment-status.enum';
import { SubscriptionPlan } from 'src/modules/subscriptions/entities/subscription-plan.entity';
import { DoctorProfile } from 'src/modules/doctors/entities/doctor-profile.entity';
import { InitiateManualPaymentDto } from '../dto/initiate-manual-payment.dto';
import { CreateCheckoutDto } from '../dto/create-checkout.dto';

@Injectable()
export class DoctorPaymentsService {
  constructor(
    @InjectRepository(Payment)
    private paymentRepo: Repository<Payment>,
    @InjectRepository(PaymentMethod)
    private methodRepo: Repository<PaymentMethod>,
    @InjectRepository(SubscriptionPlan)
    private planRepo: Repository<SubscriptionPlan>,
    @InjectRepository(DoctorProfile)
    private doctorRepo: Repository<DoctorProfile>,
  ) {}

  private async resolveDoctorId(userId: string): Promise<string> {
    const p = await this.doctorRepo.findOne({ where: { userId } });
    if (!p) throw new BadRequestException('Perfil de médico no encontrado');
    return p.id;
  }

  getAvailableMethods() {
    return this.methodRepo.find({
      where: { isActive: true },
      order: { code: 'ASC' },
    });
  }

  async initiateManual(userId: string, dto: InitiateManualPaymentDto) {
    const doctorId = await this.resolveDoctorId(userId);
    const method = await this.methodRepo.findOne({
      where: { id: dto.paymentMethodId, isActive: true },
    });
    if (!method) {
      throw new BadRequestException('Pago por comprobante no está disponible');
    }
    if (!method.requiresApproval) {
      throw new BadRequestException('MANUAL_PROOF debe tener requiresApproval=true');
    }

    const plan = await this.planRepo.findOne({
      where: { id: dto.planId, isActive: true },
    });
    if (!plan) throw new BadRequestException('Plan no disponible');

    const payment = await this.paymentRepo.save({
      doctor: { id: doctorId },
      plan,
      paymentMethod: method,
      status: PaymentStatus.PENDING_APPROVAL,
      amount: plan.price,
      amountPaid: dto.amountPaid,
      proofUrl: dto.proofUrl,
      referenceNumber: dto.referenceNumber,
    });

    return this.paymentRepo.findOne({
      where: { id: payment.id },
      relations: ['plan', 'paymentMethod'],
    });
  }

  /**
   * Crea sesión de checkout para pasarela (Stripe). Con Stripe configurado devuelve { url }.
   * Sin Stripe: lanza o devuelve mensaje según implementación.
   */
  async createCheckout(userId: string, dto: CreateCheckoutDto) {
    const doctorId = await this.resolveDoctorId(userId);
    const method = await this.methodRepo.findOne({
      where: { code: 'STRIPE', isActive: true },
    });
    if (!method) {
      throw new BadRequestException('Pago con tarjeta (Stripe) no está disponible');
    }

    const plan = await this.planRepo.findOne({
      where: { id: dto.planId, isActive: true },
    });
    if (!plan) throw new BadRequestException('Plan no disponible');

    const payment = await this.paymentRepo.save({
      doctor: { id: doctorId },
      plan,
      paymentMethod: method,
      status: PaymentStatus.PENDING,
      amount: plan.price,
    });

    const stripeSecret = process.env.STRIPE_SECRET_KEY;
    if (!stripeSecret) {
      return {
        paymentId: payment.id,
        message: 'Stripe no configurado. Configure STRIPE_SECRET_KEY. En producción se devolverá checkoutUrl.',
        checkoutUrl: null,
      };
    }

    // Stripe SDK: crear Checkout Session
    try {
      const stripe = new Stripe(stripeSecret);
      const baseUrl = process.env.FRONTEND_URL || 'http://localhost:3001';

      const session = await stripe.checkout.sessions.create({
        payment_method_types: ['card'],
        line_items: [
          {
            price_data: {
              currency: 'usd',
              product_data: {
                name: plan.name,
                description: plan.description || `Plan ${plan.name}`,
                metadata: { planId: plan.id, paymentId: payment.id, doctorId },
              },
              unit_amount: Math.round(Number(plan.price) * 100), // centavos
            },
            quantity: 1,
          },
        ],
        mode: 'payment',
        success_url: `${baseUrl}/subscription/success?session_id={CHECKOUT_SESSION_ID}`,
        cancel_url: `${baseUrl}/subscription/cancel`,
        metadata: { paymentId: payment.id, doctorId, planId: plan.id },
      });

      payment.externalId = session.id;
      payment.metadata = { ...payment.metadata, stripeSessionId: session.id };
      await this.paymentRepo.save(payment);

      return {
        paymentId: payment.id,
        checkoutUrl: session.url,
        sessionId: session.id,
      };
    } catch (e) {
      await this.paymentRepo.update(payment.id, {
        status: PaymentStatus.FAILED,
        metadata: { ...(payment.metadata || {}), error: String((e as Error).message) },
      });
      throw new BadRequestException('Error al crear sesión de pago: ' + (e as Error).message);
    }
  }

  async getMyPayments(userId: string) {
    const doctorId = await this.resolveDoctorId(userId);
    return this.paymentRepo.find({
      where: { doctor: { id: doctorId } },
      relations: ['plan', 'paymentMethod', 'doctorSubscription'],
      order: { createdAt: 'DESC' },
    });
  }
}
