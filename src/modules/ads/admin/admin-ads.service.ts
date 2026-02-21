import { Injectable, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { AdvertisementPlan } from "../entities/advertisement-plan.entity";
import { Repository } from "typeorm";
import { CreateAdvertisementPlanDto } from "../dto/create-advertisement-plan.dto";
import { UpdateAdvertisementPlanDto } from "../dto/update-advertisement-plan.dto";

@Injectable()
export class AdminAdsService {

    constructor(
        @InjectRepository(AdvertisementPlan) private readonly adsPlanRepo: Repository<AdvertisementPlan>
    ) {}

    async findAll(){
        return this.adsPlanRepo.find();
    }

    async create(dto: CreateAdvertisementPlanDto) {
        const newAdsPlan = await this.adsPlanRepo.create(dto);
        return this.adsPlanRepo.save(newAdsPlan);
    }

    async update(id: string, dto: UpdateAdvertisementPlanDto) {
        const planAds = await this.adsPlanRepo.findOneBy({ id });

        if(!planAds) throw new NotFoundException('Advertisement Plan Not Found');
        
        const data = Object.assign(planAds, dto);
        return this.adsPlanRepo.save(data);
    }
    
    async deactivate(id: string) {
        const planAds = await this.adsPlanRepo.findOneBy({ id });
    
        if(!planAds) throw new NotFoundException('Advertisement Plan Not Found');

        const status = !planAds.isActive;

        return this.adsPlanRepo.update(id, { isActive: status });        
    }

}