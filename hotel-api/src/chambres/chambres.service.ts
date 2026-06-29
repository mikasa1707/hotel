import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Chambre } from './entities/chambre.entity';
import { Etage } from '../etages/entities/etage.entity';
import { CreateChambreDto } from './dto/create-chambre.dto';
import { UpdateChambreDto } from './dto/update-chambre.dto';

@Injectable()
export class ChambresService {
  constructor(
    @InjectRepository(Chambre)
    private readonly chambreRepo: Repository<Chambre>,

    @InjectRepository(Etage)
    private readonly etageRepo: Repository<Etage>,
  ) { }

  async create(dto: CreateChambreDto): Promise<Chambre> {
    const etage = await this.etageRepo.findOne({
      where: { id: dto.etageId },
    });

    if (!etage) {
      throw new NotFoundException('Étage introuvable');
    }

    const chambre = this.chambreRepo.create({
      numero: dto.numero,
      type: dto.type,
      prixParNuit: dto.prixParNuit,
      statut: dto.statut,
      image: dto.image,
      description: dto.description,
      etage,
    });

    return this.chambreRepo.save(chambre);
  }

  findAll(): Promise<Chambre[]> {
    return this.chambreRepo.find({
      relations: {
        etage: true,
        reservations: true,
      },
      order: {
        id: 'DESC',
      },
    });
  }

  async findOne(id: number): Promise<Chambre> {
    const chambre = await this.chambreRepo.findOne({
      where: { id },
      relations: {
        etage: true,
        reservations: true,
      },
    });

    if (!chambre) {
      throw new NotFoundException('Chambre introuvable');
    }

    return chambre;
  }

  async update(id: number, dto: UpdateChambreDto): Promise<Chambre> {
    const chambre = await this.findOne(id);

    if (dto.etageId) {
      const etage = await this.etageRepo.findOne({
        where: { id: dto.etageId },
      });

      if (!etage) {
        throw new NotFoundException('Étage introuvable');
      }

      chambre.etage = etage;
    }

    Object.assign(chambre, {
      numero: dto.numero ?? chambre.numero,
      type: dto.type ?? chambre.type,
      prixParNuit: dto.prixParNuit ?? chambre.prixParNuit,
      statut: dto.statut ?? chambre.statut,
      image: dto.image ?? chambre.image,
      description: dto.description ?? chambre.description,
    });

    return this.chambreRepo.save(chambre);
  }

  async remove(id: number): Promise<{ message: string }> {
    const chambre = await this.findOne(id);
    await this.chambreRepo.remove(chambre);

    return {
      message: 'Chambre supprimée avec succès',
    };
  }

  async disponibles(
    dateDebut: string,
    dateFin: string,
  ) {
    return this.chambreRepo
      .createQueryBuilder('chambre')
      .leftJoin(
        'chambre.reservations',
        'reservation',
        `
      reservation.dateDebut <= :dateFin
      AND reservation.dateFin >= :dateDebut
      AND reservation.statut != :annulee
      `,
        {
          dateDebut,
          dateFin,
          annulee: 'ANNULEE',
        },
      )
      .where('reservation.id IS NULL')
      .getMany();
  }

}