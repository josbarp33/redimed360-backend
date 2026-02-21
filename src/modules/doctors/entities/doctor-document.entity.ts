import { Column, CreateDateColumn, Entity, ManyToOne, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";
import { DoctorProfile } from "./doctor-profile.entity";
import { DoctorDocumentStatus } from "src/common/enums/doctor-document.entity";

@Entity('doctor_documents')
export class DoctorDocument {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => DoctorProfile, {
    onDelete: 'CASCADE',
  })
  doctor: DoctorProfile;

  @Column()
  type: string;
  // Ej: LICENSE, DEGREE, ID, CERTIFICATE

  @Column()
  fileUrl: string;
  // URL en S3, Cloudinary, etc.

  @Column({
    type: 'enum',
    enum: DoctorDocumentStatus,
    default: DoctorDocumentStatus.PENDING,
  })
  status: DoctorDocumentStatus;

  @Column({ type: 'text', nullable: true })
  adminNotes?: string;

  @CreateDateColumn()
  uploadedAt: Date;

  @UpdateDateColumn()
  reviewedAt: Date;
}
