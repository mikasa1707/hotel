import { Client } from 'src/clients/entities/client.entity';
import {
  Column,
  CreateDateColumn,
  Entity,
  ManyToOne,
  PrimaryGeneratedColumn,
  JoinColumn,
} from 'typeorm';

export enum CommandeClientStatut {
  NOUVELLE = 'NOUVELLE',
  TRAITEE = 'TRAITEE',
  REFUSEE = 'REFUSEE',
}

@Entity('commandes_clients')
export class CommandeClient {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  nomClient!: string;

  @Column()
  telephone!: string;

  @Column({ nullable: true })
  email!: string;

  @Column({ nullable: true })
  chambreSouhaitee!: string;

  @Column({ type: 'date' })
  dateArrivee!: Date;

  @Column({ type: 'date' })
  dateDepart!: Date;

  @Column({ type: 'text', nullable: true })
  message!: string;

  @Column({
    type: 'enum',
    enum: CommandeClientStatut,
    default: CommandeClientStatut.NOUVELLE,
  })
  statut!: CommandeClientStatut;

  // 👉 FK explicite
  @Column({ nullable: true })
  clientId!: number | null;

  // 👉 relation optionnelle
  @ManyToOne(() => Client, (client) => client.reservations, {
    nullable: true,
    onDelete: 'SET NULL',
  })
  @JoinColumn({ name: 'clientId' })
  client!: Client | null;

  @CreateDateColumn()
  createdAt!: Date;
}