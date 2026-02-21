import { Injectable, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { SubscriptionPlan } from "../entities/subscription-plan.entity";
import { Repository } from "typeorm";
import { CreatePlanDto } from "../dto/create-plan.dto";

@Injectable()
export class AdminSubscriptionsService {
  constructor(
    @InjectRepository(SubscriptionPlan)
    private planRepo: Repository<SubscriptionPlan>,
  ) {}

  create(dto: CreatePlanDto) {
    return this.planRepo.save(dto);
  }

  findAll() {
    return this.planRepo.find();
  }

  update(id: string, dto: Partial<CreatePlanDto>) {
    return this.planRepo.update(id, dto);
  }

  async deactivate(id: string) {
    const plan = await this.planRepo.findOneBy({ id });

    if (!plan) throw new NotFoundException('Plan not found');

    let state = !plan.isActive;

    return this.planRepo.update(id, { isActive: state });
  }
}
