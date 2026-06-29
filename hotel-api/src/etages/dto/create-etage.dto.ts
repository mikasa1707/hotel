import { IsNotEmpty, IsNumber, IsString } from 'class-validator';

export class CreateEtageDto {
  @IsString()
    @IsNotEmpty()
    nom!: string;

  @IsNumber()
    numero!: number;

  @IsNumber()
    etablissementId!: number;
}