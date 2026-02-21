import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToOne,
  OneToMany,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';
import { Role } from 'src/common/enums/role.enum';
import { PatientProfile } from './patient-profile.entity';
import { DoctorProfile } from 'src/modules/doctors/entities/doctor-profile.entity';
import { Review } from 'src/modules/reviews/entities/review.entity';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ unique: true })
  email: string;

  @Column({ nullable: true })
  password?: string;

  @Column({ type: 'enum', enum: Role })
  role: Role;

  @Column({ nullable: true, unique: true })
  googleId?: string;

  @Column({ nullable: true })
  refreshTokenHash?: string;

  @Column({ default: false })
  isEmailVerified: boolean;

  @Column({ default: false })
  isBanned: boolean;

  @OneToOne(() => PatientProfile, (p) => p.user)
  patientProfile?: PatientProfile;

  @OneToOne(() => DoctorProfile, (d) => d.user)
  doctorProfile?: DoctorProfile;

  @OneToMany(() => Review, (r) => r.patient)
  reviews: Review[];

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @Column({ type: 'timestamp', nullable: true })
  passwordChangedAt: Date;

  @Column({ type: 'timestamp', nullable: true })
  refreshTokenExpiresAt?: Date;

}
