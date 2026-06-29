import {
  Column,
  CreateDateColumn,
  Entity,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';

import { Facture } from '../../factures/entities/facture.entity';
import { Reservation } from 'src/reservations/entities/reservation.entity';

export enum PaiementMode {
  ESPECES = 'ESPECES',
  MVOLA = 'MVOLA',
  ORANGE_MONEY = 'ORANGE_MONEY',
  AIRTEL_MONEY = 'AIRTEL_MONEY',
  CARTE = 'CARTE',
}

@Entity('paiements')
export class Paiement {
  @PrimaryGeneratedColumn()
  id!: number;

  @ManyToOne(() => Facture, {
    onDelete: 'CASCADE',
  })
  facture!: Facture;

  @Column('decimal', {
    precision: 10,
    scale: 2,
  })
  montant!: number;

  @Column({
    type: 'enum',
    enum: PaiementMode,
  })
  mode!: PaiementMode;

  @Column({
    nullable: true,
  })
  referencePaiement!: string;


  @ManyToOne(() => Reservation, { nullable: false })
  reservation!: Reservation;

  @CreateDateColumn()
  createdAt!: Date;
}