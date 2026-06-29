import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  OneToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';

import { Reservation } from '../../reservations/entities/reservation.entity';

export enum FactureStatut {
  NON_PAYEE = 'NON_PAYEE',
  PARTIELLE = 'PARTIELLE',
  PAYEE = 'PAYEE',
}

@Entity('factures')
export class Facture {
  @PrimaryGeneratedColumn()
    id!: number;

  @Column({
        unique: true,
    })
    numeroFacture!: string;

  @OneToOne(
    () => Reservation,
    (reservation) => reservation.facture,
  )
  @JoinColumn()
  reservation!: Reservation;

  @Column('decimal', {
        precision: 10,
        scale: 2,
    })
    montantTotal!: number;

  @Column('decimal', {
        precision: 10,
        scale: 2,
        default: 0,
    })
    montantPaye!: number;

  @Column('decimal', {
        precision: 10,
        scale: 2,
    })
    resteAPayer!: number;

  @Column({
        type: 'enum',
        enum: FactureStatut,
        default: FactureStatut.NON_PAYEE,
    })
    statut!: FactureStatut;

  @CreateDateColumn()
    dateFacture!: Date;
}