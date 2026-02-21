import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Payment } from '../entities/payment.entity';
import { PaymentStatus } from 'src/common/enums/payment-status.enum';
import { DoctorSubscriptionsService } from 'src/modules/subscriptions/doctor/doctor-subscriptions.service';
import { ReviewPaymentDto } from '../dto/review-payment.dto';

@Injectable()
export class AdminPaymentsService {
  constructor(
    @InjectRepository(Payment)
    private paymentRepo: Repository<Payment>,
    private doctorSubService: DoctorSubscriptionsService,
  ) {}

  async findAll(filters: {
    status?: PaymentStatus;
    paymentMethodId?: string;
    from?: string;
    to?: string;
    page?: number;
    limit?: number;
  }) {
    const { status, paymentMethodId, from, to, page = 1, limit = 20 } = filters;

    const qb = this.paymentRepo
      .createQueryBuilder('p')
      .leftJoinAndSelect('p.doctor', 'd')
      .leftJoinAndSelect('p.plan', 'plan')
      .leftJoinAndSelect('p.paymentMethod', 'pm')
      .leftJoinAndSelect('p.doctorSubscription', 'ds')
      .orderBy('p.createdAt', 'DESC');

    if (status) qb.andWhere('p.status = :status', { status });
    if (paymentMethodId) qb.andWhere('p.paymentMethodId = :paymentMethodId', { paymentMethodId });
    if (from) qb.andWhere('p.createdAt >= :from', { from });
    if (to) qb.andWhere('p.createdAt <= :to', { to });

    qb.skip((page - 1) * limit).take(limit);

    const [items, total] = await qb.getManyAndCount();
    return { items, total, page, limit };
  }

  async findOne(id: string) {
    const p = await this.paymentRepo.findOne({
      where: { id },
      relations: ['doctor', 'plan', 'paymentMethod', 'doctorSubscription'],
    });
    if (!p) throw new NotFoundException('Pago no encontrado');
    return p;
  }

  async getPendingApproval() {
    return this.paymentRepo.find({
      where: { status: PaymentStatus.PENDING_APPROVAL },
      relations: ['doctor', 'plan', 'paymentMethod'],
      order: { createdAt: 'ASC' },
    });
  }

  async approve(id: string, dto: ReviewPaymentDto, adminUserId: string) {
    const payment = await this.paymentRepo.findOne({
      where: { id },
      relations: ['doctor', 'plan', 'paymentMethod'],
    });

    if (!payment) throw new NotFoundException('Pago no encontrado');
    if (payment.status !== PaymentStatus.PENDING_APPROVAL) {
      throw new BadRequestException('Solo se pueden aprobar pagos en PENDING_APPROVAL');
    }

    const sub = await this.doctorSubService.activateSubscription(
      payment.doctor.id,
      payment.plan.id,
      Number(payment.amountPaid),
      'EXTERNAL'
    );

    payment.status = PaymentStatus.APPROVED;
    payment.processedAt = new Date();
    payment.processedBy = adminUserId;
    payment.adminNotes = dto.adminNotes ?? undefined;
    payment.doctorSubscription = sub;
    await this.paymentRepo.save(payment);

    return this.findOne(id);
  }

  async reject(id: string, dto: ReviewPaymentDto, adminUserId: string) {
    const payment = await this.paymentRepo.findOne({ where: { id } });

    if (!payment) throw new NotFoundException('Pago no encontrado');
    if (payment.status !== PaymentStatus.PENDING_APPROVAL) {
      throw new BadRequestException('Solo se pueden rechazar pagos en PENDING_APPROVAL');
    }

    payment.status = PaymentStatus.REJECTED;
    payment.processedAt = new Date();
    payment.processedBy = adminUserId;
    payment.adminNotes = dto.adminNotes ?? undefined;
    await this.paymentRepo.save(payment);

    return this.findOne(id);
  }
}
