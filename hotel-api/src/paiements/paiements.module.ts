import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { Paiement } from './entities/paiement.entity';
import { PaiementsService } from './paiements.service';
import { PaiementsController } from './paiements.controller';
import { Facture } from '../factures/entities/facture.entity';
import { Reservation } from '../reservations/entities/reservation.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Paiement, Facture, Reservation])],
  controllers: [PaiementsController],
  providers: [PaiementsService],
  exports: [TypeOrmModule],
})
export class PaiementsModule {}