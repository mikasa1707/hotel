import {
  Column,
  CreateDateColumn,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { Reservation } from '../../reservations/entities/reservation.entity';
import { CommandeClient } from '../../commandes-client/entities/commande-client.entity';

@Entity('clients')
export class Client {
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
    nullable: true,
  })
  adresse!: string;

  @Column({
    nullable: true,
  })
  pieceIdentite!: string;

  @OneToMany(
    () => Reservation,
    (reservation) => reservation.client
  )
  reservations!: Reservation[];

  @OneToMany(
    () => CommandeClient,
    (commande) => commande.client
  )
  commandes_clients!: CommandeClient[];

  @CreateDateColumn()
  createdAt!: Date;
}