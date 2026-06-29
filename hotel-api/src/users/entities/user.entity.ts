import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

export enum UserRole {
  ADMIN = 'ADMIN',
  GERANT = 'GERANT',
  RECEPTIONNISTE = 'RECEPTIONNISTE',
  PERSONNEL = 'PERSONNEL',
}

@Entity('users')
export class User {
  @PrimaryGeneratedColumn()
    id!: number;

  @Column()
    nom!: string;

  @Column()
    prenom!: string;

  @Column({
        unique: true,
    })
    email!: string;

  @Column()
    password!: string;

  @Column({
        type: 'enum',
        enum: UserRole,
        default: UserRole.PERSONNEL,
    })
    role!: UserRole;

  @Column({
        default: true,
    })
    actif!: boolean;

  @CreateDateColumn()
    createdAt!: Date;

  @UpdateDateColumn()
    updatedAt!: Date;
}