import {
  Column,
  CreateDateColumn,
  Entity,
  ManyToOne,
  OneToOne,
  JoinColumn,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { DoctorProfile } from 'src/modules/doctors/entities/doctor-profile.entity';
import { SubscriptionPlan } from 'src/modules/subscriptions/entities/subscription-plan.entity';
import { PaymentMethod } from './payment-method.entity';
import { PaymentStatus } from 'src/common/enums/payment-status.enum';
import { DoctorSubscription } from 'src/modules/subscriptions/entities/doctor-subscription.entity';

@Entity('payments')
export class Payment {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => DoctorProfile, { onDelete: 'CASCADE' })
  doctor: DoctorProfile;

  @ManyToOne(() => SubscriptionPlan)
  plan: SubscriptionPlan;

  @ManyToOne(() => PaymentMethod)
  paymentMethod: PaymentMethod;

  @Column({ type: 'enum', enum: PaymentStatus })
  status: PaymentStatus;

  @Column('decimal', { precision: 12, scale: 2 })
  amount: number;
  
  @Column('decimal', { precision: 12, scale: 2 })
  amountPaid: number;

  /** URL del comprobante (pago móvil, transferencia). Requerido si requiresApproval. */
  @Column({ nullable: true })
  proofUrl?: string;

  /** Número de referencia/operación que el usuario ingresó (opcional). */
  @Column({ nullable: true })
  referenceNumber?: string;

  /** ID externo (Stripe payment_intent id, etc.). */
  @Column({ nullable: true })
  externalId?: string;

  /** Notas del admin al aprobar/rechazar. */
  @Column({ type: 'text', nullable: true })
  adminNotes?: string;

  @Column({ type: 'timestamp', nullable: true })
  processedAt?: Date;

  /** User id del SUPER_ADMIN que aprobó/rechazó (carga manual). */
  @Column({ nullable: true })
  processedBy?: string;

  @OneToOne(() => DoctorSubscription, { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn()
  doctorSubscription?: DoctorSubscription;

  @Column({ type: 'jsonb', nullable: true })
  metadata?: Record<string, unknown>;

  @CreateDateColumn()
  createdAt: Date;
}
