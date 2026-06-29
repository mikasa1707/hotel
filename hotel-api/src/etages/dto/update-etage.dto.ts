import { PartialType } from '@nestjs/mapped-types';
import { CreateEtageDto } from './create-etage.dto';

export class UpdateEtageDto extends PartialType(CreateEtageDto) {}