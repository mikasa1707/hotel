import { IsBoolean, IsEmail, IsEnum, IsNumber, IsOptional, IsString } from 'class-validator';
import { PersonnelPoste } from '../entities/personnel.entity';
import { Type } from 'class-transformer';

export class CreatePersonnelDto {
    @IsString()
    nom!: string;

    @IsString()
    prenom!: string;

    @IsString()
    telephone!: string;

    @IsOptional()
    @IsEmail()
    email?: string;

    @IsEnum(PersonnelPoste)
    poste!: PersonnelPoste;

    @IsOptional()
    @Type(() => Number)
    @IsNumber()
    salaire?: number;

    @IsOptional()
    @IsBoolean()
    actif?: boolean;
}