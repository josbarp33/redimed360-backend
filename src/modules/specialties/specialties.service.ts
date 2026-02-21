import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateSpecialtyDto } from './dto/create-specialty.dto';
import { UpdateSpecialtyDto } from './dto/update-specialty.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Specialty } from './entities/specialty.entity';
import { Repository } from 'typeorm';

@Injectable()
export class SpecialtiesService {

  constructor(
    @InjectRepository(Specialty) private readonly specialtyRepo: Repository<Specialty>
  ){}


  async create(createSpecialtyDto: CreateSpecialtyDto) {
    
    const specialtyName = createSpecialtyDto.name.trim().toUpperCase();
    
    const specialty = await this.specialtyRepo.findOneBy({ name: specialtyName})

    if(specialty) throw new ConflictException('Spiecialty already exists');

    const newSpecialty = this.specialtyRepo.create({
      name: specialtyName
    });
    
    return this.specialtyRepo.save(newSpecialty);
  }

  async findAll() {
    return this.specialtyRepo.find();
  }

  async findAllPaginate(filters: {
    page?: number,
    limit?: number 
  }) {
    const pageNumber = filters.page ?? 1;
    const pageLimit = filters.limit ?? 10;
    const [data, total] = await this.specialtyRepo.findAndCount({
      skip: (pageNumber - 1) * pageLimit,
      take: pageLimit,
      order: { name: 'ASC' },
  });

  return {
      data,
      meta: {
          total,
          lastPage: Math.ceil(total / pageLimit),
          currentPage: pageNumber,
      },
    };
  }

  async findOne(id: string) {
    const specialty = await this.specialtyRepo.findOneBy({ id })
    
    if(!specialty) throw new NotFoundException('Specialty not found')

    return specialty;
  }

  async update(id: string, updateSpecialtyDto: UpdateSpecialtyDto) {
    const specialty = await this.specialtyRepo.findOneBy({ id })
    
    if(!specialty) throw new NotFoundException('Specialty not found')

    const data = {
      name: updateSpecialtyDto.name?.trim().toUpperCase()
    }

    const updateSpecialty = Object.assign(specialty, data);

    return this.specialtyRepo.save(updateSpecialty);
  }

  async deactivate(id: string) {
    const plan = await this.specialtyRepo.findOneBy({ id });

    if (!plan) throw new NotFoundException('Specialty not found');

    let state = !plan.isActive;

    return this.specialtyRepo.update(id, { isActive: state });
  }
}
