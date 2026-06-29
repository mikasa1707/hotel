import { IsDateString, IsEmail, IsEnum, IsOptional, IsString } from 'class-validator';
import { CommandeClientStatut } from '../entities/commande-client.entity';

export class CreateCommandeClientDto {
    @IsString()
    nomClient!: string;

    @IsString()
    telephone!: string;

    @IsOptional()
    @IsEmail()
    email?: string;

    @IsOptional()
    @IsString()
    chambreSouhaitee?: string;

    @IsDateString()
    dateArrivee!: string;

    @IsDateString()
    dateDepart!: string;

    @IsOptional()
    @IsString()
    message?: string;

    @IsOptional()
    @IsEnum(CommandeClientStatut)
    statut?: CommandeClientStatut;
}