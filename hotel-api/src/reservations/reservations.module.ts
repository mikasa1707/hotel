import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { Reservation } from './entities/reservation.entity';
import { ReservationsService } from './reservations.service';
import { ReservationsController } from './reservations.controller';
import { Chambre } from '../chambres/entities/chambre.entity';
import { Client } from '../clients/entities/client.entity';
import { NotificationsModule } from '../gateway/notifications.module';

@Module({
  imports: [TypeOrmModule.forFeature([Reservation, Chambre, Client]), NotificationsModule],
  controllers: [ReservationsController],
  providers: [ReservationsService],
  exports: [TypeOrmModule],
})
export class ReservationsModule {}