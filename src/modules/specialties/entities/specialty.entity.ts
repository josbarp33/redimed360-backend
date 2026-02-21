import { DoctorProfile } from "src/modules/doctors/entities/doctor-profile.entity";
import { Column, CreateDateColumn, Entity, ManyToMany, PrimaryGeneratedColumn } from "typeorm";

@Entity('specialties')
export class Specialty {
    @PrimaryGeneratedColumn('uuid')
    id: string;
    @Column()
    name: string;
    @Column({ type: 'boolean', default: true })
    isActive: boolean;

    @ManyToMany(() => DoctorProfile, (doctor) => doctor.specialties)
    doctors: DoctorProfile[];

    @CreateDateColumn()
    createdAt: Date;
    
}
