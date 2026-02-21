import { AdStatus } from "src/common/enums/ad-status.enum";
import { DoctorProfile } from "src/modules/doctors/entities/doctor-profile.entity";
import { Column, CreateDateColumn, Entity, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { AdvertisementPlan } from "./advertisement-plan.entity";

@Entity('advertisements')
export class Advertisement {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => DoctorProfile, (d) => d.ads, { onDelete: 'CASCADE' })
  doctor: DoctorProfile;

  @ManyToOne(() => AdvertisementPlan, (a) => a.advertisements )
  planAds: AdvertisementPlan;

  @Column()
  title: string;

  @Column()
  imageUrl: string;

  @Column()
  redirectUrl: string;

  @Column({ type: 'enum', enum: AdStatus })
  status: AdStatus;

  @Column()
  startDate: Date;

  @Column()
  endDate: Date;

  @CreateDateColumn()
  createdAt: Date;
}
