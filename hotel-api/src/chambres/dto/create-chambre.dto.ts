import {
    IsEnum,
    IsNotEmpty,
    IsNumber,
    IsOptional,
    IsString,
    Min,
} from 'class-validator';
import { ChambreStatut, ChambreType } from '../entities/chambre.entity';

export class CreateChambreDto {
    @IsString()
    @IsNotEmpty()
    numero!: string;

    @IsEnum(ChambreType)
    type!: ChambreType;

    @IsNumber()
    @Min(0)
    prixParNuit!: number;

    @IsOptional()
    @IsEnum(ChambreStatut)
    statut?: ChambreStatut;

    @IsOptional()
    @IsString()
    image?: string;

    @IsOptional()
    @IsString()
    description?: string;

    @IsNumber()
    etageId!: number;
}