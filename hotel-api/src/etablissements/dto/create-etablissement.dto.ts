import { IsOptional, IsString, IsNotEmpty } from 'class-validator';

export class CreateEtablissementDto {
    @IsString()
    @IsNotEmpty()
    nom!: string;

    @IsString()
    adresse!: string;

    @IsString()
    telephone!: string;

    @IsOptional()
    @IsString()
    email?: string;

    @IsOptional()
    @IsString()
    logo?: string;

    @IsOptional()
    @IsString()
    description?: string;
}