import {
  Column,
  Entity,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { Etablissement } from '../../etablissements/entities/etablissement.entity';
import { Chambre } from '../../chambres/entities/chambre.entity';

@Entity('etages')
export class Etage {
  @PrimaryGeneratedColumn()
    id!: number;

  @Column()
    nom!: string;

  @Column()
    numero!: number;

  @ManyToOne(
    () => Etablissement,
    (etablissement) => etablissement.etages,
    {
      onDelete: 'CASCADE',
    },
  )
  etablissement!: Etablissement;

  @OneToMany(() => Chambre, (chambre) => chambre.etage)
    chambres!: Chambre[];
}