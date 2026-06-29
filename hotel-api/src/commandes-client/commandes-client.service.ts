import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import {
  CommandeClient,
  CommandeClientStatut,
} from './entities/commande-client.entity';
import { CreateCommandeClientDto } from './dto/create-commande-client.dto';
import { UpdateCommandeClientDto } from './dto/update-commande-client.dto';

@Injectable()
export class CommandesClientService {
  constructor(
    @InjectRepository(CommandeClient)
    private readonly repo: Repository<CommandeClient>,
  ) {}

  create(dto: CreateCommandeClientDto) {
    return this.repo.save(
      this.repo.create({
        ...dto,
        statut: dto.statut ?? CommandeClientStatut.NOUVELLE,
        dateArrivee: new Date(dto.dateArrivee),
        dateDepart: new Date(dto.dateDepart),
      }),
    );
  }

  findAll() {
    return this.repo.find({ order: { id: 'DESC' } });
  }

  async findOne(id: number) {
    const commande = await this.repo.findOne({ where: { id } });
    if (!commande) throw new NotFoundException('Commande client introuvable');
    return commande;
  }

  async update(id: number, dto: UpdateCommandeClientDto) {
    const commande = await this.findOne(id);

    Object.assign(commande, {
      ...dto,
      dateArrivee: dto.dateArrivee ? new Date(dto.dateArrivee) : commande.dateArrivee,
      dateDepart: dto.dateDepart ? new Date(dto.dateDepart) : commande.dateDepart,
    });

    return this.repo.save(commande);
  }

  async traiter(id: number) {
    const commande = await this.findOne(id);
    commande.statut = CommandeClientStatut.TRAITEE;
    return this.repo.save(commande);
  }

  async refuser(id: number) {
    const commande = await this.findOne(id);
    commande.statut = CommandeClientStatut.REFUSEE;
    return this.repo.save(commande);
  }

  async remove(id: number) {
    const commande = await this.findOne(id);
    await this.repo.remove(commande);
    return { message: 'Commande client supprimée avec succès' };
  }
}