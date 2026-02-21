import { DoctorProfile } from "src/modules/doctors/entities/doctor-profile.entity";
import { User } from "src/modules/users/entities/user.entity";
import { Column, CreateDateColumn, Entity, Index, ManyToOne, PrimaryGeneratedColumn, Unique, UpdateDateColumn } from "typeorm";

@Entity('reviews')
@Index(['doctor'])
@Index(['rating'])
@Unique(['patient', 'doctor'])
export class Review {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => DoctorProfile, (d) => d.reviews, { onDelete: 'CASCADE' })
  doctor: DoctorProfile;

  @ManyToOne(() => User, (u) => u.reviews, { onDelete: 'CASCADE' })
  patient: User;

  @Column()
  rating: number;

  @Column({ nullable: true })
  comment?: string;

  @Column({ default: true })
  isApproved: boolean;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
