import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PaymentMethod } from '../entities/payment-method.entity';
import { CreatePaymentMethodDto } from '../dto/create-payment-method.dto';
import { UpdatePaymentMethodDto } from '../dto/update-payment-method.dto';

@Injectable()
export class AdminPaymentMethodsService {
  constructor(
    @InjectRepository(PaymentMethod)
    private repo: Repository<PaymentMethod>,
  ) {}

  create(dto: CreatePaymentMethodDto) {
    return this.repo.save(dto);
  }

  findAll() {
    return this.repo.find({ order: { code: 'ASC' } });
  }

  async findOne(id: string) {
    const m = await this.repo.findOneBy({ id });
    if (!m) throw new NotFoundException('Método de pago no encontrado');
    return m;
  }

  async update(id: string, dto: UpdatePaymentMethodDto) {
    await this.findOne(id);
    await this.repo.update(id, dto as object);
    return this.findOne(id);
  }

  async deactivate(id: string) {
    const m = await this.findOne(id);
    await this.repo.update(id, { isActive: !m.isActive });
    return this.findOne(id);
  }
}
