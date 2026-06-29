import { IsEnum, IsNumber, IsString, Min } from 'class-validator';
import { MaterielCategorie } from '../entities/materiel.entity';

export class CreateMaterielDto {
  @IsString()
    nom!: string;

  @IsEnum(MaterielCategorie)
    categorie!: MaterielCategorie;

  @IsNumber()
    @Min(0)
    quantite!: number;

  @IsNumber()
    @Min(0)
    seuilMinimum!: number;

  @IsNumber()
    etablissementId!: number;
}