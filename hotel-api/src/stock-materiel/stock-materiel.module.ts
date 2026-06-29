import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { Materiel } from './entities/materiel.entity';
import { StockMaterielService } from './stock-materiel.service';
import { StockMaterielController } from './stock-materiel.controller';
import { Etablissement } from '../etablissements/entities/etablissement.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Materiel, Etablissement])],
  controllers: [StockMaterielController],
  providers: [StockMaterielService],
  exports: [TypeOrmModule],
})
export class StockMaterielModule {}