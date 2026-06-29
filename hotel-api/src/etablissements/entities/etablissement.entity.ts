import {
  Column,
  CreateDateColumn,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { Etage } from '../../etages/entities/etage.entity';

@Entity('etablissements')
export class Etablissement {
  @PrimaryGeneratedColumn()
    id!: number;

  @Column()
    nom!: string;

  @Column()
    adresse!: string;

  @Column()
    telephone!: string;

  @Column({
        nullable: true,
    })
    email!: string;

  @Column({
        nullable: true,
    })
    logo!: string;

  @Column({
        type: 'text',
        nullable: true,
    })
    description!: string;

  @OneToMany(() => Etage, (etage) => etage.etablissement)
    etages!: Etage[];

  @CreateDateColumn()
    createdAt!: Date;

  @UpdateDateColumn()
    updatedAt!: Date;
}