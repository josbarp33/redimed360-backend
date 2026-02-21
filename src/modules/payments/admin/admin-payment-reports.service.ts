import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Payment } from '../entities/payment.entity';
import { PaymentStatus } from 'src/common/enums/payment-status.enum';

@Injectable()
export class AdminPaymentReportsService {
  constructor(
    @InjectRepository(Payment)
    private paymentRepo: Repository<Payment>,
  ) {}

  /**
   * Métricas de pagos recibidos (APPROVED + COMPLETED = cobros efectivos por membresías).
   */
  async getMetrics(filters: { from?: string; to?: string }) {
    const { from, to } = filters;

    const qb = this.paymentRepo
      .createQueryBuilder('p')
      .where('p.status IN (:...statuses)', {
        statuses: [PaymentStatus.APPROVED, PaymentStatus.COMPLETED],
      });

    if (from) qb.andWhere('p.processedAt >= :from', { from });
    if (to) qb.andWhere('p.processedAt <= :to', { to });

    const total = await qb.select('COALESCE(SUM(p.amount), 0)', 'total').getRawOne<{ total: string }>();
    const count = await qb.select('COUNT(p.id)', 'count').getRawOne<{ count: string }>();

    const qbMethod = this.paymentRepo
      .createQueryBuilder('p')
      .select('pm.code', 'methodCode')
      .addSelect('pm.name', 'methodName')
      .addSelect('COUNT(p.id)', 'count')
      .addSelect('COALESCE(SUM(p.amount), 0)', 'total')
      .innerJoin('p.paymentMethod', 'pm')
      .where('p.status IN (:...statuses)', {
        statuses: [PaymentStatus.APPROVED, PaymentStatus.COMPLETED],
      });
    if (from) qbMethod.andWhere('p.processedAt >= :from', { from });
    if (to) qbMethod.andWhere('p.processedAt <= :to', { to });
    const byMethod = await qbMethod.groupBy('pm.code').addGroupBy('pm.name').getRawMany();

    return {
      totalReceived: Number(total?.total ?? 0),
      transactionsCount: Number(count?.count ?? 0),
      byMethod: byMethod.map((r) => ({
        methodCode: r.methodCode,
        methodName: r.methodName,
        count: Number(r.count),
        total: Number(r.total),
      })),
      filters: { from, to },
    };
  }

  /**
   * Listado para reportes/exportación: pagos cobrados (APPROVED, COMPLETED) con datos para Excel/CSV.
   */
  async getReport(filters: {
    from?: string;
    to?: string;
    paymentMethodId?: string;
    page?: number;
    limit?: number;
  }) {
    const { from, to, paymentMethodId, page = 1, limit = 100 } = filters;

    const qb = this.paymentRepo
      .createQueryBuilder('p')
      .leftJoinAndSelect('p.doctor', 'd')
      .leftJoinAndSelect('p.plan', 'plan')
      .leftJoinAndSelect('p.paymentMethod', 'pm')
      .where('p.status IN (:...statuses)', {
        statuses: [PaymentStatus.APPROVED, PaymentStatus.COMPLETED],
      })
      .orderBy('p.processedAt', 'DESC');

    if (from) qb.andWhere('p.processedAt >= :from', { from });
    if (to) qb.andWhere('p.processedAt <= :to', { to });
    if (paymentMethodId) qb.andWhere('p.paymentMethodId = :paymentMethodId', { paymentMethodId });

    qb.skip((page - 1) * limit).take(limit);

    const [items, total] = await qb.getManyAndCount();

    const rows = items.map((p) => ({
      id: p.id,
      date: p.processedAt || p.createdAt,
      doctorId: p.doctor?.id,
      doctorName: p.doctor?.fullName,
      planName: p.plan?.name,
      planCode: p.plan?.code,
      methodCode: p.paymentMethod?.code,
      methodName: p.paymentMethod?.name,
      amount: Number(p.amount),
      status: p.status,
    }));

    return { rows, total, page, limit };
  }
}
