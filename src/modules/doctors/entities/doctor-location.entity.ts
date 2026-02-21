import { Column, CreateDateColumn, Entity, ManyToOne, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { DoctorProfile } from "./doctor-profile.entity";
import { Schedule } from "src/modules/schedules/entities/schedule.entity";

@Entity('doctor_locations')
export class DoctorLocation {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => DoctorProfile, (d) => d.locations, { onDelete: 'CASCADE' })
  doctor: DoctorProfile;

  @Column()
  name: string;

  @Column()
  address: string;

  @Column()
  city: string;

  @Column()
  country: string;

  @Column('float')
  latitude: number;

  @Column('float')
  longitude: number;

  @Column({ nullable: true })
  phone?: string;

  @Column({ nullable: true })
  email?: string;

  @OneToMany(() => Schedule, (s) => s.location)
  schedules: Schedule[];

  @Column({ default: true })
  isActive: boolean;

  @CreateDateColumn()
  createdAt: Date;
}
