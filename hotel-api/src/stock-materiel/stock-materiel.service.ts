import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Materiel } from './entities/materiel.entity';
import { Etablissement } from '../etablissements/entities/etablissement.entity';
import { CreateMaterielDto } from './dto/create-materiel.dto';
import { UpdateMaterielDto } from './dto/update-materiel.dto';

@Injectable()
export class StockMaterielService {
  constructor(
    @InjectRepository(Materiel)
    private readonly repo: Repository<Materiel>,

    @InjectRepository(Etablissement)
    private readonly etablissementRepo: Repository<Etablissement>,
  ) {}

  async create(dto: CreateMaterielDto) {
    const etablissement = await this.etablissementRepo.findOne({
      where: { id: dto.etablissementId },
    });

    if (!etablissement) throw new NotFoundException('Établissement introuvable');

    const materiel = this.repo.create({
      nom: dto.nom,
      categorie: dto.categorie,
      quantite: dto.quantite,
      seuilMinimum: dto.seuilMinimum,
      etablissement,
    });

    return this.repo.save(materiel);
  }

  findAll() {
    return this.repo.find({
      relations: { etablissement: true },
      order: { id: 'DESC' },
    });
  }

  async findOne(id: number) {
    const materiel = await this.repo.findOne({
      where: { id },
      relations: { etablissement: true },
    });

    if (!materiel) throw new NotFoundException('Matériel introuvable');

    return materiel;
  }

  async update(id: number, dto: UpdateMaterielDto) {
    const materiel = await this.findOne(id);

    if (dto.etablissementId) {
      const etablissement = await this.etablissementRepo.findOne({
        where: { id: dto.etablissementId },
      });

      if (!etablissement) throw new NotFoundException('Établissement introuvable');

      materiel.etablissement = etablissement;
    }

    materiel.nom = dto.nom ?? materiel.nom;
    materiel.categorie = dto.categorie ?? materiel.categorie;
    materiel.quantite = dto.quantite ?? materiel.quantite;
    materiel.seuilMinimum = dto.seuilMinimum ?? materiel.seuilMinimum;

    return this.repo.save(materiel);
  }

  async ajouterStock(id: number, quantite: number) {
    const materiel = await this.findOne(id);
    materiel.quantite = Number(materiel.quantite) + Number(quantite);
    return this.repo.save(materiel);
  }

  async retirerStock(id: number, quantite: number) {
    const materiel = await this.findOne(id);
    materiel.quantite = Math.max(0, Number(materiel.quantite) - Number(quantite));
    return this.repo.save(materiel);
  }

  stockBas() {
    return this.repo
      .createQueryBuilder('materiel')
      .leftJoinAndSelect('materiel.etablissement', 'etablissement')
      .where('materiel.quantite <= materiel.seuilMinimum')
      .getMany();
  }

  async remove(id: number) {
    const materiel = await this.findOne(id);
    await this.repo.remove(materiel);
    return { message: 'Matériel supprimé avec succès' };
  }
}