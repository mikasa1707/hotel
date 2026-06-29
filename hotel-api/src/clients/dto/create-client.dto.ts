import { IsEmail, IsOptional, IsString, IsNotEmpty } from 'class-validator';

export class CreateClientDto {
    @IsString()
    @IsNotEmpty()
    nom!: string;

    @IsString()
    @IsNotEmpty()
    prenom!: string;

    @IsString()
    telephone!: string;

    @IsOptional()
    @IsEmail()
    email?: string;

    @IsOptional()
    @IsString()
    adresse?: string;

    @IsOptional()
    @IsString()
    pieceIdentite?: string;
}