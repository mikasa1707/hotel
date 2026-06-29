import { IsNumber } from 'class-validator';

export class CreateFactureDto {
  @IsNumber()
    reservationId!: number;
}