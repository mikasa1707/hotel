import {
  Column,
  Entity,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { Etage } from '../../etages/entities/etage.entity';
import { Reservation } from '../../reservations/entities/reservation.entity';

export enum ChambreType {
  SIMPLE = 'SIMPLE',
  DOUBLE = 'DOUBLE',
  SUITE = 'SUITE',
}

export enum ChambreStatut {
  DISPONIBLE = 'DISPONIBLE',
  OCCUPEE = 'OCCUPEE',
  RESERVEE = 'RESERVEE',
  MAINTENANCE = 'MAINTENANCE',
}

@Entity('chambres')
export class Chambre {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  numero!: string;

  @Column({
    type: 'enum',
    enum: ChambreType,
    default: ChambreType.SIMPLE,
  })
  type!: ChambreType;

  @Column('decimal', {
    precision: 10,
    scale: 2,
  })
  prixParNuit!: number;

  @Column({
    type: 'enum',
    enum: ChambreStatut,
    default: ChambreStatut.DISPONIBLE,
  })
  statut!: ChambreStatut;

  @Column({
    nullable: true,
  })
  image!: string;

  @Column({
    type: 'text',
    nullable: true,
  })
  description!: string;

  @ManyToOne(() => Etage, (etage) => etage.chambres, {
    onDelete: 'CASCADE',
  })
  etage!: Etage;

  @OneToMany(
    () => Reservation,
    (reservation) => reservation.chambre
  )
  reservations!: Reservation[];
}