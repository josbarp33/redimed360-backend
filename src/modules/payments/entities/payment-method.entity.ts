import {
  Column,
  CreateDateColumn,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { Payment } from './payment.entity';

@Entity('payment_methods')
export class PaymentMethod {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ unique: true })
  code: string; // MANUAL_PROOF, STRIPE, etc.

  @Column()
  name: string;

  @Column({ type: 'text', nullable: true })
  description?: string;

  @Column({ default: true })
  isActive: boolean;

  /**
   * true = carga manual (transferencia, pago móvil) → requiere aprobación SUPER_ADMIN.
   * false = pasarela (Stripe, etc.) → activación automática al confirmar el procesador.
   */
  @Column({ default: true })
  requiresApproval: boolean;

  /** Configuración (claves por entorno, nombres de env, etc.). No almacenar secretos en texto. */
  @Column({ type: 'jsonb', nullable: true })
  config?: Record<string, unknown>;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @OneToMany(() => Payment, (p) => p.paymentMethod)
  payments: Payment[];
}
