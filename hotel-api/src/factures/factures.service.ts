import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import PDFDocument from 'pdfkit';
import { Response } from 'express';

import {
  Facture,
  FactureStatut,
} from './entities/facture.entity';

import { Reservation } from '../reservations/entities/reservation.entity';
import { CreateFactureDto } from './dto/create-facture.dto';

@Injectable()
export class FacturesService {
  constructor(
    @InjectRepository(Facture)
    private readonly factureRepo: Repository<Facture>,

    @InjectRepository(Reservation)
    private readonly reservationRepo: Repository<Reservation>,
  ) { }

  async create(dto: CreateFactureDto) {
    const reservation = await this.reservationRepo.findOne({
      where: { id: dto.reservationId },
      relations: {
        client: true,
        chambre: true,
        facture: true,
      },
    });

    if (!reservation) {
      throw new NotFoundException('Réservation introuvable');
    }

    if (reservation.facture) {
      throw new BadRequestException(
        'Une facture existe déjà pour cette réservation',
      );
    }

    const numeroFacture = await this.generateNumeroFacture();

    const facture = this.factureRepo.create({
      numeroFacture,
      reservation,
      montantTotal: reservation.montantTotal,
      montantPaye: 0,
      resteAPayer: reservation.montantTotal,
      statut: FactureStatut.NON_PAYEE,
    });

    return this.factureRepo.save(facture);
  }

  findAll() {
    return this.factureRepo.find({
      relations: {
        reservation: {
          client: true,
          chambre: true,
        },
      },
      order: {
        id: 'DESC',
      },
    });
  }

  async findOne(id: number) {
    const facture = await this.factureRepo.findOne({
      where: { id },
      relations: {
        reservation: {
          client: true,
          chambre: true,
        },
      },
    });

    if (!facture) {
      throw new NotFoundException('Facture introuvable');
    }

    return facture;
  }

  async remove(id: number) {
    const facture = await this.findOne(id);

    await this.factureRepo.remove(facture);

    return {
      message: 'Facture supprimée avec succès',
    };
  }

  private async generateNumeroFacture(): Promise<string> {
    const count = await this.factureRepo.count();

    const numero = String(count + 1).padStart(4, '0');

    return `FAC-${new Date().getFullYear()}-${numero}`;
  }

  async generatePdf(id: number, res: Response) {

    const facture =
      await this.factureRepo.findOne({
        where: { id },
        relations: [
          'reservation',
          'reservation.client',
          'reservation.chambre',
        ],
      });

    const doc = new PDFDocument();

    res.setHeader(
      'Content-Type',
      'application/pdf',
    );

    res.setHeader(
      'Content-Disposition',
      `inline; filename=facture-${id}.pdf`,
    );

    doc.pipe(res);

    doc
      .fontSize(26)
      .text('FACTURE HOTEL', {
        align: 'center',
      });

    doc.moveDown();

    doc.text(
      `Client: ${facture?.reservation.client.nom}`,
    );

    doc.text(
      `Chambre: ${facture?.reservation.chambre.numero}`,
    );

    doc.text(
      `Montant: ${facture?.montantTotal} €`,
    );

    doc.text(
      `Statut: ${facture?.statut}`,
    );

    doc.end();
  }
}