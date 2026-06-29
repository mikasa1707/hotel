import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
} from 'typeorm';

export enum PersonnelPoste {
  RECEPTIONNISTE = 'RECEPTIONNISTE',
  FEMME_DE_CHAMBRE = 'FEMME_DE_CHAMBRE',
  MANAGER = 'MANAGER',
  SECURITE = 'SECURITE',
}

@Entity('personnels')
export class Personnel {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  nom!: string;

  @Column()
  prenom!: string;

  @Column()
  telephone!: string;

  @Column({
    nullable: true,
  })
  email!: string;

  @Column({
    type: 'enum',
    enum: PersonnelPoste,
  })
  poste!: PersonnelPoste;

  @Column('decimal', {
    precision: 10,
    scale: 2,
    nullable: true,
  })
  salaire!: number;

  @Column({
    default: true,
  })
  actif!: boolean;

  @CreateDateColumn()
  createdAt!: Date;
}