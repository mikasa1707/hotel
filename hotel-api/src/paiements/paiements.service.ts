import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Paiement } from './entities/paiement.entity';
import {
  Facture,
  FactureStatut,
} from '../factures/entities/facture.entity';

import { CreatePaiementDto } from './dto/create-paiement.dto';
import { Reservation } from '../reservations/entities/reservation.entity';

@Injectable()
export class PaiementsService {
  constructor(
    @InjectRepository(Paiement)
    private readonly paiementRepo: Repository<Paiement>,

    @InjectRepository(Facture)
    private readonly factureRepo: Repository<Facture>,

    @InjectRepository(Reservation)
    private readonly reservationRepo: Repository<Reservation>,
  ) { }

  async create(dto: CreatePaiementDto) {
    const facture = await this.factureRepo.findOne({
      where: { id: dto.factureId },
      relations: {
        reservation: true,
      },
    });

    if (!facture) {
      throw new NotFoundException('Facture introuvable');
    }

    if (dto.montant > facture.resteAPayer) {
      throw new BadRequestException(
        'Le montant dépasse le reste à payer',
      );
    }

    const paiement = this.paiementRepo.create({
      facture,
      montant: dto.montant,
      mode: dto.mode,
      referencePaiement: dto.referencePaiement,
    });

    facture.montantPaye =
      Number(facture.montantPaye) + Number(dto.montant);

    facture.resteAPayer =
      Number(facture.montantTotal) -
      Number(facture.montantPaye);

    if (facture.resteAPayer <= 0) {
      facture.statut = FactureStatut.PAYEE;
      facture.resteAPayer = 0;
    } else {
      facture.statut = FactureStatut.PARTIELLE;
    }

    await this.factureRepo.save(facture);

    return this.paiementRepo.save(paiement);
  }

  findAll() {
    return this.paiementRepo.find({
      relations: {
        facture: {
          reservation: {
            client: true,
            chambre: true,
          },
        },
      },
      order: {
        id: 'DESC',
      },
    });
  }

  async findOne(id: number) {
    const paiement = await this.paiementRepo.findOne({
      where: { id },
      relations: {
        facture: {
          reservation: {
            client: true,
            chambre: true,
          },
        },
      },
    });

    if (!paiement) {
      throw new NotFoundException('Paiement introuvable');
    }

    return paiement;
  }

  async payer(dto: CreatePaiementDto) {
    const reservation =
      await this.reservationRepo.findOne({
        where: { id: dto.reservationId },
      });

    if (!reservation) {
      throw new NotFoundException(
        'Réservation introuvable',
      );
    }

    const paiement = this.paiementRepo.create({
      montant: dto.montant,
      mode: dto.mode,
      reservation, // OK maintenant
    });

    return this.paiementRepo.save(paiement);
  }
}