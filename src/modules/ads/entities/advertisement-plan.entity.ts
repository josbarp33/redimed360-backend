import { AdsType } from "src/common/enums/ads-type.enum";
import { Column, CreateDateColumn, Entity, OneToMany, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";
import { Advertisement } from "./advertisement.entity";

@Entity('advertisement_plans')
export class AdvertisementPlan {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column()
    name: string;
    
    @Column({ type: 'text' })
    description: string;
    
    @Column({ type: 'enum', enum: AdsType })
    type: AdsType;

    @Column({ type: 'int' })
    quantityDays: number;

    @Column('decimal')
    price: number;

    @Column({ type: 'boolean', default: true })
    isActive: boolean;

    @CreateDateColumn()
    createdAt: Date;

    @UpdateDateColumn()
    updatedAt: Date;

    @OneToMany(() => Advertisement, (pa) => pa.planAds)
    advertisements: Advertisement[];
}