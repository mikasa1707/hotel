import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Etage } from './entities/etage.entity';
import { Etablissement } from '../etablissements/entities/etablissement.entity';
import { CreateEtageDto } from './dto/create-etage.dto';
import { UpdateEtageDto } from './dto/update-etage.dto';

@Injectable()
export class EtagesService {
  constructor(
    @InjectRepository(Etage)
    private readonly repo: Repository<Etage>,

    @InjectRepository(Etablissement)
    private readonly etablissementRepo: Repository<Etablissement>,
  ) {}

  async create(dto: CreateEtageDto) {
    const etablissement = await this.etablissementRepo.findOne({
      where: { id: dto.etablissementId },
    });

    if (!etablissement) {
      throw new NotFoundException('Établissement introuvable');
    }

    const etage = this.repo.create({
      nom: dto.nom,
      numero: dto.numero,
      etablissement,
    });

    return this.repo.save(etage);
  }

  findAll() {
    return this.repo.find({
      relations: { etablissement: true, chambres: true },
      order: { numero: 'ASC' },
    });
  }

  async findOne(id: number) {
    const etage = await this.repo.findOne({
      where: { id },
      relations: { etablissement: true, chambres: true },
    });

    if (!etage) throw new NotFoundException('Étage introuvable');

    return etage;
  }

  async update(id: number, dto: UpdateEtageDto) {
    const etage = await this.findOne(id);

    if (dto.etablissementId) {
      const etablissement = await this.etablissementRepo.findOne({
        where: { id: dto.etablissementId },
      });

      if (!etablissement) {
        throw new NotFoundException('Établissement introuvable');
      }

      etage.etablissement = etablissement;
    }

    etage.nom = dto.nom ?? etage.nom;
    etage.numero = dto.numero ?? etage.numero;

    return this.repo.save(etage);
  }

  async remove(id: number) {
    const etage = await this.findOne(id);
    await this.repo.remove(etage);
    return { message: 'Étage supprimé avec succès' };
  }
}