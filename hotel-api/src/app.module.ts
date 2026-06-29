import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';

import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { EtablissementsModule } from './etablissements/etablissements.module';
import { EtagesModule } from './etages/etages.module';
import { ChambresModule } from './chambres/chambres.module';
import { ClientsModule } from './clients/clients.module';
import { ReservationsModule } from './reservations/reservations.module';
import { FacturesModule } from './factures/factures.module';
import { PaiementsModule } from './paiements/paiements.module';
import { PersonnelModule } from './personnel/personnel.module';
import { StockMaterielModule } from './stock-materiel/stock-materiel.module';
import { CommandesClientModule } from './commandes-client/commandes-client.module';
import { DashboardModule } from './dashboard/dashboard.module';

import { AdminSeed } from './seeds/admin.seed';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),

    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        type: 'mysql',
        host: config.get<string>('DB_HOST'),
        port: Number(config.get<number>('DB_PORT')),
        username: config.get<string>('DB_USER'),
        password: config.get<string>('DB_PASS'),
        database: config.get<string>('DB_NAME'),
        autoLoadEntities: true,
        synchronize: true,
      }),
    }),

    AuthModule,
    UsersModule,
    EtablissementsModule,
    EtagesModule,
    ChambresModule,
    ClientsModule,
    ReservationsModule,
    FacturesModule,
    PaiementsModule,
    PersonnelModule,
    StockMaterielModule,
    CommandesClientModule,
    DashboardModule,
  ],
  providers: [AdminSeed],
})
export class AppModule {}