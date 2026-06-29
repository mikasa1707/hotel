import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { CommandeClient } from './entities/commande-client.entity';
import { CommandesClientService } from './commandes-client.service';
import { CommandesClientController } from './commandes-client.controller';
import { Client } from 'src/clients/entities/client.entity';

@Module({
  imports: [TypeOrmModule.forFeature([CommandeClient, Client])],
  controllers: [CommandesClientController],
  providers: [CommandesClientService],
  exports: [TypeOrmModule],
})
export class CommandesClientModule {}