import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { Facture } from './entities/facture.entity';
import { FacturesService } from './factures.service';
import { FacturesController } from './factures.controller';
import { Reservation } from '../reservations/entities/reservation.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Facture, Reservation])],
  controllers: [FacturesController],
  providers: [FacturesService],
  exports: [TypeOrmModule],
})
export class FacturesModule {}