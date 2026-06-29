import {
    IsEnum,
    IsNumber,
    IsOptional,
    IsString,
    Min,
} from 'class-validator';

import { PaiementMode } from '../entities/paiement.entity';

export class CreatePaiementDto {
    @IsNumber()
    factureId!: number;

    @IsNumber()
    @Min(1)
    montant!: number;

    @IsEnum(PaiementMode)
    mode!: PaiementMode;

    @IsOptional()
    @IsString()
    referencePaiement?: string;

    @IsNumber()
    reservationId!: number;
}