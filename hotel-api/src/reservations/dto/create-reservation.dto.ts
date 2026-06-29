import { IsDateString, IsEnum, IsNumber, IsOptional, Min } from 'class-validator';
import { ReservationStatut } from '../entities/reservation.entity';

export class CreateReservationDto {
    @IsNumber()
    clientId!: number;

    @IsNumber()
    chambreId!: number;

    @IsDateString()
    dateArrivee!: string;

    @IsDateString()
    dateDepart!: string;

    @IsNumber()
    @Min(1)
    nombrePersonnes!: number;

    @IsOptional()
    @IsEnum(ReservationStatut)
    statut?: ReservationStatut;
}