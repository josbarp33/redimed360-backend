import { DoctorLocation } from "src/modules/doctors/entities/doctor-location.entity";
import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from "typeorm";

@Entity('schedules')
export class Schedule {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => DoctorLocation, (l) => l.schedules, { onDelete: 'CASCADE' })
  location: DoctorLocation;

  @Column()
  dayOfWeek: number;

  @Column()
  startTime: string;

  @Column()
  endTime: string;
}
