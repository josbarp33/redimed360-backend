import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity('countries')
export class Country {
    
    @PrimaryGeneratedColumn('uuid')
    id: string;
    
    @Column()
    name: string;
    
    @Column()
    es_name: string;
    
    @Column({ type: 'boolean', default: false })
    isActive: boolean;
}