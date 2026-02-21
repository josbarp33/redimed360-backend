import { Column, Entity, JoinColumn, OneToOne, PrimaryGeneratedColumn } from "typeorm";
import { DoctorProfile } from "./doctor-profile.entity";


@Entity('doctor_avatar')
export class DoctorAvatar {

    @PrimaryGeneratedColumn('uuid')
    id: string;

    @OneToOne(()=>DoctorProfile, d => d.avatar, { onDelete: 'CASCADE' })
    @JoinColumn({ name: 'doctorId' })
    doctor: DoctorProfile;

    @Column({ type: 'text'})
    avatar: string;

    @Column()
    mimeType: string;
}