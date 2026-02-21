import { DataSource } from 'typeorm';
import { PaymentMethod } from '../modules/payments/entities/payment-method.entity';

const MANUAL = {
  code: 'MANUAL_PROOF',
  name: 'Transferencia / comprobante',
  description: 'Carga manual de comprobante (transferencia, pago móvil). Requiere aprobación del administrador.',
  isActive: true,
  requiresApproval: true,
};

const STRIPE = {
  code: 'STRIPE',
  name: 'Tarjeta (Stripe)',
  description: 'Pago con tarjeta a través de Stripe. Activación automática al confirmar el pago.',
  isActive: true,
  requiresApproval: false,
};

export async function seedPaymentMethods(dataSource: DataSource) {
  const repo = dataSource.getRepository(PaymentMethod);
  for (const m of [MANUAL, STRIPE]) {
    const exists = await repo.findOne({ where: { code: m.code } });
    if (!exists) {
      await repo.save(repo.create(m));
      console.log(`[seed] PaymentMethod ${m.code} creado`);
    }
  }
}
