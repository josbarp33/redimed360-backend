import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Country } from './entities/country.entity';
import { Repository } from 'typeorm';

@Injectable()
export class CountriesService {

    constructor(
        @InjectRepository(Country) private readonly countryRep: Repository<Country>
    ) {}


    async findAll(){
        return await this.countryRep.find({
            order: {
                es_name: 'ASC',
                isActive: 'ASC'
            }
        });
    }

    async findAcitves(){
        return await this.countryRep.findBy({ isActive: true });
    }


    async deactivate(id: string){
        const country = await this.countryRep.findOneBy({ id });

        if(!country) throw new NotFoundException('Country Not Found');

        const status = !country.isActive;

        return this.countryRep.update(id, { isActive: status });
    }


}
