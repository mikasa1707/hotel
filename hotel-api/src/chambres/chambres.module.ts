import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { Chambre } from './entities/chambre.entity';
import { ChambresService } from './chambres.service';
import { ChambresController } from './chambres.controller';
import { Etage } from '../etages/entities/etage.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Chambre, Etage])],
  controllers: [ChambresController],
  providers: [ChambresService],
})
export class ChambresModule {}