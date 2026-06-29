import {
  Column,
  CreateDateColumn,
  Entity,
  ManyToOne,
  OneToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';

import { Chambre } from '../../chambres/entities/chambre.entity';
import { Client } from '../../clients/entities/client.entity';
import { Facture } from '../../factures/entities/facture.entity';

export enum ReservationStatut {
  EN_ATTENTE = 'EN_ATTENTE',
  CONFIRMEE = 'CONFIRMEE',
  ANNULEE = 'ANNULEE',
  TERMINEE = 'TERMINEE',
  CHECK_IN = 'CHECK_IN',
  CHECK_OUT = 'CHECK_OUT',
  NO_SHOW = 'NO_SHOW',
}

@Entity('reservations')
export class Reservation {
  @PrimaryGeneratedColumn()
  id!: number;

  @ManyToOne(() => Client, (client) => client.reservations)
  client!: Client;

  @ManyToOne(
    () => Chambre,
    (chambre) => chambre.reservations,
  )
  chambre!: Chambre;

  @Column({
    type: 'date',
  })
  dateArrivee!: Date;

  @Column({
    type: 'date',
  })
  dateDepart!: Date;

  @Column()
  nombrePersonnes!: number;

  @Column({
    type: 'enum',
    enum: ReservationStatut,
    default: ReservationStatut.EN_ATTENTE,
  })
  statut!: ReservationStatut;

  @Column('decimal', {
    precision: 10,
    scale: 2,
  })
  montantTotal!: number;

  @OneToOne(() => Facture, (facture) => facture.reservation)
  facture!: Facture;

  @Column({
    type: 'datetime',
    nullable: true,
  })
  dateCheckIn?: Date;

  @Column({
    type: 'datetime',
    nullable: true,
  })
  dateCheckOut?: Date;

  @CreateDateColumn()
  createdAt!: Date;
}