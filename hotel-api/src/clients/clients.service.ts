import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Client } from './entities/client.entity';
import { CreateClientDto } from './dto/create-client.dto';
import { UpdateClientDto } from './dto/update-client.dto';

@Injectable()
export class ClientsService {
  constructor(
    @InjectRepository(Client)
    private readonly repo: Repository<Client>,
  ) { }

  create(dto: CreateClientDto) {
    return this.repo.save(this.repo.create(dto));
  }

  findAll() {
    return this.repo.find({
      relations: {
        reservations: { chambre: true },
        commandes_clients: true,
      },
      order: { id: 'DESC' },
    }).then(clients =>
      clients.map(client => ({
        ...client,
        activites: [
          ...client.reservations.map(r => ({
            type: 'RESERVATION',
            id: r.id,
            dateArrivee: r.dateArrivee,
            dateDepart: r.dateDepart,
            statut: r.statut,
            chambre: r.chambre,
            montantTotal: r.montantTotal,
            numero: r.chambre?.numero,
          })),

          ...client.commandes_clients.map(c => ({
            type: 'COMMANDE',
            id: c.id,
            dateArrivee: c.dateArrivee,
            dateDepart: c.dateDepart,
            statut: c.statut,
            chambreSouhaitee: c.chambreSouhaitee,
            message: c.message,
          })),
        ],
      })),
    );
  }

  async findOne(id: number) {
    const client = await this.repo.findOne({
      where: { id },
      relations: { reservations: true, commandes_clients: true },
    });

    if (!client) throw new NotFoundException('Client introuvable');

    return client;
  }

  async update(id: number, dto: UpdateClientDto) {
    const client = await this.findOne(id);
    Object.assign(client, dto);
    return this.repo.save(client);
  }

  async remove(id: number) {
    const client = await this.findOne(id);
    await this.repo.remove(client);
    return { message: 'Client supprimé avec succès' };
  }
}