import { Injectable, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { AdsModule } from "../ads.module";
import { Repository } from "typeorm";
import { CreateAdsDto } from "../dto/create-ads.dto";
import { AdvertisementPlan } from "../entities/advertisement-plan.entity";
import { DoctorProfile } from "src/modules/doctors/entities/doctor-profile.entity";

@Injectable()
export class AdsDoctorService {

    constructor(
        @InjectRepository(AdsModule) private readonly adsRepo: Repository<AdsModule>,
        @InjectRepository(AdvertisementPlan) private readonly adsPlanRepo: Repository<AdvertisementPlan>,
        @InjectRepository(DoctorProfile) private readonly doctorRepo: Repository<DoctorProfile>

    ) {}

    async create(userId: string, dto: CreateAdsDto) {
        const planAds = await this.adsPlanRepo.findOneBy({ id: dto.planAdsId });

        if (!planAds) throw new NotFoundException('Plan Selected Not Found');

        const doctor = await this.doctorRepo.findOne({
            where: { user: { id: userId } }
        });
        
        if(!doctor) throw new NotFoundException('Doctor Not Found');


        const { planAdsId, ...adsData } = dto;

        const ads = this.adsRepo.create({
            ...adsData,
            planAds
        });

        return this.adsRepo.save(ads);
    }

    async findAll(userId: string) {
        const doctor = await this.doctorRepo.findOne({
            where: { user: { id: userId } }
        });

        if(!doctor) throw new NotFoundException('Doctor Not Found');

        return this.adsRepo.findBy({
            where: { doctor: { id: doctor.id } }
        })
    }

    async findPlansActive() {
        const plans = await this.adsPlanRepo.findBy({
            isActive: true
        });

        return plans;
    }

}