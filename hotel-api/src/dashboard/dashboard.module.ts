import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { DashboardService } from './dashboard.service';
import { DashboardController } from './dashboard.controller';
import { Chambre } from '../chambres/entities/chambre.entity';
import { Client } from '../clients/entities/client.entity';
import { Reservation } from '../reservations/entities/reservation.entity';
import { Facture } from '../factures/entities/facture.entity';
import { Materiel } from '../stock-materiel/entities/materiel.entity';
import { CommandeClient } from '../commandes-client/entities/commande-client.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Chambre,
      Client,
      Reservation,
      Facture,
      Materiel,
      CommandeClient,
    ]),
  ],
  controllers: [DashboardController],
  providers: [DashboardService],
})
export class DashboardModule {}