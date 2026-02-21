import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToOne,
  OneToMany,
  JoinColumn,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToMany,
  JoinTable,
} from 'typeorm';
import { DoctorLocation } from './doctor-location.entity';
import { DoctorDocument } from './doctor-document.entity';
import { User } from 'src/modules/users/entities/user.entity';
import { DoctorVerificationStatus } from 'src/common/enums/doctor-verification-status.enum';
import { Review } from 'src/modules/reviews/entities/review.entity';
import { Advertisement } from 'src/modules/ads/entities/advertisement.entity';
import { Specialty } from 'src/modules/specialties/entities/specialty.entity';
import { DoctorAvatar } from './doctor-avatar.entity';
import { DoctorSubscription } from 'src/modules/subscriptions/entities/doctor-subscription.entity';

@Entity('doctor_profiles')
export class DoctorProfile {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ unique: true })
  userId: string;

  @OneToOne(() => User, user => user.doctorProfile, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'userId' })
  user: User;

  @Column()
  fullName: string;

  @Column({ unique: true, nullable: true })
  slug: string;

  @ManyToMany(() => Specialty, (specialty) => specialty.doctors, {
    cascade: true, // Permite guardar especialidades al guardar el doctor si se desea
    eager: false,  // Cargar especialidades cuando se consulte el doctor (útil para el listado)
  })
  @JoinTable({
    name: 'doctor_specialties', // Nombre de la tabla intermedia
    joinColumn: {
      name: 'doctorId',          // Columna en tabla intermedia hacia DoctorProfile
      referencedColumnName: 'id',
    },
    inverseJoinColumn: {
      name: 'specialtyId',       // Columna en tabla intermedia hacia Specialty
      referencedColumnName: 'id',
    },
  })
  specialties: Specialty[];

  @Column({ type: 'text' })
  bio: string;

  @Column()
  licenseNumber: string;

  @Column()
  country: string;

  @Column({default: 0})
  yearsOfExperience: number

  @Column({
    type: 'enum',
    enum: DoctorVerificationStatus,
    default: DoctorVerificationStatus.PENDING,
  })
  verificationStatus: DoctorVerificationStatus;

  @Column({ nullable: true })
  verifiedAt?: Date;

  @Column({ type: 'float', default: 0 })
  rating: number;

  @Column({ default: 0 })
  totalReviews: number;

  @Column({ default: 0 })
  profileViews: number;

  @Column({ type: 'text', nullable: true })
  verificationNotes?: string;

  @OneToMany(() => DoctorLocation, (l) => l.doctor)
  locations: DoctorLocation[];

  @OneToMany(() => DoctorDocument, (d) => d.doctor)
  documents: DoctorDocument[];

  @OneToMany(() => Review, (r) => r.doctor)
  reviews: Review[];

  @OneToMany(() => Advertisement, (a) => a.doctor)
  ads: Advertisement[];

  @OneToOne(() => DoctorAvatar, da => da.doctor)
  avatar: DoctorAvatar;

  @OneToMany(() => DoctorSubscription, sub => sub.doctor)
  subscriptions: DoctorSubscription[];

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
