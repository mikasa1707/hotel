import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { Etage } from './entities/etage.entity';
import { EtagesService } from './etages.service';
import { EtagesController } from './etages.controller';
import { Etablissement } from '../etablissements/entities/etablissement.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Etage, Etablissement])],
  controllers: [EtagesController],
  providers: [EtagesService],
})
export class EtagesModule {}