import { Column, CreateDateColumn, Entity, OneToMany, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";

@Entity('subscription_plans')
export class SubscriptionPlan {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  // 🆔 Identidad
  @Column({ unique: true })
  code: string; // FREE | BASIC | PRO | PREMIUM

  @Column()
  name: string;

  @Column({ type: 'text' })
  description: string;

  // 💰 Pricing
  @Column('decimal')
  price: number;

  @Column()
  durationInDays: number;

  @Column({ default: true })
  isActive: boolean;

  // 🎯 FEATURES (boolean)
  @Column({ default: false })
  featuredInSearch: boolean;

  @Column({ default: false })
  highlightedProfile: boolean;

  @Column({ default: false })
  canReceiveReviews: boolean;

  @Column({ default: false })
  canReplyReviews: boolean;

  @Column({ default: false })
  canSeeAnalytics: boolean;

  @Column({ default: false })
  prioritySupport: boolean;

  // 🔢 LIMITES
  @Column({ type: 'int', default: 1 })
  maxLocations: number;

  @Column({ type: 'int', default: 0 })
  maxAppointmentsPerMonth: number;

  @Column({ type: 'int', default: 0 })
  profileBoostScore: number;

  // 🧪 FLEX (opcional, futuro)
  @Column({ type: 'jsonb', nullable: true })
  extraFeatures?: Record<string, any>;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
