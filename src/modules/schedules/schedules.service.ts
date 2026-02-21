import { BadRequestException, ConflictException, ForbiddenException, Injectable, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Schedule } from "./entities/schedule.entity";
import { Repository } from "typeorm";
import { DoctorLocation } from "../doctors/entities/doctor-location.entity";
import { BulkCreateScheduleDto } from "./dto/bulk-create-schedule.dto";
import { UpdateScheduleDto } from "./dto/update-schedule.dto";
import { DoctorProfile } from "../doctors/entities/doctor-profile.entity";
import { User } from "../users/entities/user.entity";

@Injectable()
export class SchedulesService {
  constructor(
    @InjectRepository(Schedule)
    private readonly scheduleRepo: Repository<Schedule>,
    
    @InjectRepository(DoctorProfile)
    private readonly doctorRepo: Repository<DoctorProfile>,

    @InjectRepository(DoctorLocation)
    private readonly locationRepo: Repository<DoctorLocation>,
  ) {}

  async createBulk(
    doctorId: string,
    dto: BulkCreateScheduleDto,
  ) {
    const profile = await this.doctorRepo.findOne({
      where: { user: { id: doctorId } }
    });

    const location = await this.locationRepo.findOne({
      where: {
        id: dto.locationId,
        doctor: { id: profile?.id },
      },
      relations: ['doctor', 'schedules'],
    });

    if (!location) {
      throw new ForbiddenException('No tienes acceso a esta localidad');
    }

    for (const newSchedule of dto.schedules) {
      // Validar horas
      if (newSchedule.startTime >= newSchedule.endTime) {
        throw new BadRequestException
        (
          'La hora de inicio debe ser menor a la de fin',
        );
      }

      const overlaps = location.schedules.some((existing) =>
        existing.dayOfWeek === newSchedule.dayOfWeek &&
        this.isOverlapping(
          newSchedule.startTime,
          newSchedule.endTime,
          existing.startTime,
          existing.endTime,
        ),
      );

      if (overlaps) {
        throw new ConflictException(
          `Solapamiento detectado el día ${newSchedule.dayOfWeek}`,
        );
      }
    }

    const schedules = dto.schedules.map((s) =>
      this.scheduleRepo.create({
        ...s,
        location,
      }),
    );

    return this.scheduleRepo.save(schedules);
  }

  async findByLocation(locationId: string) {
    return this.scheduleRepo.find({
      where: { location: { id: locationId } },
      order: { dayOfWeek: 'ASC', startTime: 'ASC' },
    });
  }

  async update(
    userId: string,
    scheduleId: string,
    dto: UpdateScheduleDto,
  ) {
    const doctor = await this.doctorRepo.findOne({
      where: { user: { id: userId }}
    });

    if(!doctor) throw new NotFoundException('Doctor Not Found');

    const schedule = await this.scheduleRepo.findOne({
      where: { id: scheduleId },
      relations: ['location', 'location.doctor', 'location.schedules'],
    });

    if (!schedule || schedule.location.doctor.id !== doctor.id) {
      throw new ForbiddenException();
    }

    const startTime = dto.startTime ?? schedule.startTime;
    const endTime = dto.endTime ?? schedule.endTime;
    const dayOfWeek = dto.dayOfWeek ?? schedule.dayOfWeek;

    if (startTime >= endTime) {
      throw new BadRequestException('Horario inválido');
    }

    const overlaps = schedule.location.schedules.some((existing) =>
      existing.id !== schedule.id &&
      existing.dayOfWeek === dayOfWeek &&
      this.isOverlapping(
        startTime,
        endTime,
        existing.startTime,
        existing.endTime,
      ),
    );

    if (overlaps) {
      throw new ConflictException('Horario se solapa con otro existente');
    }

    Object.assign(schedule, dto);
    return this.scheduleRepo.save(schedule);
  }

  async remove(doctorId: string, scheduleId: string) {
    const schedule = await this.scheduleRepo.findOne({
      where: { id: scheduleId },
      relations: ['location', 'location.doctor'],
    });

    if (!schedule || schedule.location.doctor.id !== doctorId) {
      throw new ForbiddenException();
    }

    await this.scheduleRepo.remove(schedule);
    return { message: 'Horario eliminado' };
  }

  private isOverlapping(
    newStart: string,
    newEnd: string,
    existingStart: string,
    existingEnd: string,
  ): boolean {
    return newStart < existingEnd && newEnd > existingStart;
  }
}
