import {
  Column,
  Entity,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';

import { Etablissement } from '../../etablissements/entities/etablissement.entity';

export enum MaterielCategorie {
  LINGE = 'LINGE',
  PRODUIT_NETTOYAGE = 'PRODUIT_NETTOYAGE',
  EQUIPEMENT = 'EQUIPEMENT',
  ELECTRONIQUE = 'ELECTRONIQUE',
}

@Entity('materiels')
export class Materiel {
  @PrimaryGeneratedColumn()
    id!: number;

  @Column()
    nom!: string;

  @Column({
        type: 'enum',
        enum: MaterielCategorie,
        default: "LINGE"
    })
    categorie!: MaterielCategorie;

  @Column({
        default: 0,
    })
    quantite!: number;

  @Column({
        default: 0,
    })
    seuilMinimum!: number;

  @ManyToOne(() => Etablissement, {
        onDelete: 'CASCADE',
    })
    etablissement: Etablissement = new Etablissement;
}