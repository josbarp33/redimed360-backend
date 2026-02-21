import { DoctorProfile } from "src/modules/doctors/entities/doctor-profile.entity";
import { Column, CreateDateColumn, Entity, Index, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { SubscriptionPlan } from "./subscription-plan.entity";
import { SubscriptionStatus } from "src/common/enums/subscription-status.enum";

@Entity('doctor_subscriptions')
@Index(['doctor', 'status'])
export class DoctorSubscription {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => DoctorProfile, { onDelete: 'CASCADE' })
  doctor: DoctorProfile;

  @ManyToOne(() => SubscriptionPlan)
  plan: SubscriptionPlan;

  @Column({ type: 'enum', enum: SubscriptionStatus })
  status: SubscriptionStatus;

  @Column()
  startsAt: Date;

  @Column()
  endsAt: Date;

  @Column('decimal')
  pricePaid: number;

  @CreateDateColumn()
  createdAt: Date;
}