import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Between, In, LessThan, MoreThan, Not, Repository } from 'typeorm';

import { Reservation, ReservationStatut } from './entities/reservation.entity';
import { Chambre, ChambreStatut } from '../chambres/entities/chambre.entity';
import { Client } from '../clients/entities/client.entity';
import { CreateReservationDto } from './dto/create-reservation.dto';
import { UpdateReservationDto } from './dto/update-reservation.dto';
import { NotificationsGateway } from '../gateway/notifications.gateway';

@Injectable()
export class ReservationsService {
  constructor(
    @InjectRepository(Reservation)
    private readonly repo: Repository<Reservation>,

    @InjectRepository(Chambre)
    private readonly chambreRepo: Repository<Chambre>,

    @InjectRepository(Client)
    private readonly clientRepo: Repository<Client>,

    private readonly gateway: NotificationsGateway,
  ) { }


  async create(dto: CreateReservationDto) {
    const client = await this.clientRepo.findOne({ where: { id: dto.clientId } });
    if (!client) throw new NotFoundException('Client introuvable');

    const chambre = await this.chambreRepo.findOne({ where: { id: dto.chambreId } });
    if (!chambre) throw new NotFoundException('Chambre introuvable');

    if (chambre.statut !== ChambreStatut.DISPONIBLE) {
      throw new BadRequestException('Cette chambre n’est pas disponible');
    }

    const dateArrivee = new Date(dto.dateArrivee);
    const dateDepart = new Date(dto.dateDepart);

    if (dateDepart <= dateArrivee) {
      throw new BadRequestException('La date de départ doit être après la date d’arrivée');
    }

    const nuits = Math.ceil(
      (dateDepart.getTime() - dateArrivee.getTime()) / (1000 * 60 * 60 * 24),
    );

    const montantTotal = Number(chambre.prixParNuit) * nuits;

    const reservation = this.repo.create({
      client,
      chambre,
      dateArrivee,
      dateDepart,
      nombrePersonnes: dto.nombrePersonnes,
      statut: dto.statut ?? ReservationStatut.CONFIRMEE,
      montantTotal,
    });

    chambre.statut = ChambreStatut.RESERVEE;
    await this.chambreRepo.save(chambre);
    const saved = await this.repo.save(reservation);
    this.gateway.notifyReservation(saved);
    return saved;
  }

  findAll() {
    return this.repo.find({
      relations: {
        client: true,
        chambre: true,
        facture: true,
      },
      order: { id: 'DESC' },
    });
  }

  async findOne(id: number) {
    const reservation = await this.repo.findOne({
      where: { id },
      relations: {
        client: true,
        chambre: true,
        facture: true,
      },
    });

    if (!reservation) throw new NotFoundException('Réservation introuvable');

    return reservation;
  }

  async update(id: number, dto: UpdateReservationDto) {
    const reservation = await this.findOne(id);

    if (dto.clientId) {
      const client = await this.clientRepo.findOne({ where: { id: dto.clientId } });
      if (!client) throw new NotFoundException('Client introuvable');
      reservation.client = client;
    }

    if (dto.chambreId) {
      const chambre = await this.chambreRepo.findOne({ where: { id: dto.chambreId } });
      if (!chambre) throw new NotFoundException('Chambre introuvable');
      reservation.chambre = chambre;
    }

    if (dto.dateArrivee) {
      reservation.dateArrivee = new Date(dto.dateArrivee);
    }

    if (dto.dateDepart) {
      reservation.dateDepart = new Date(dto.dateDepart);
    }

    if (dto.nombrePersonnes) {
      reservation.nombrePersonnes = dto.nombrePersonnes;
    }

    if (dto.statut) {
      reservation.statut = dto.statut;
    }

    return this.repo.save(reservation);
  }

  async annuler(id: number) {
    const reservation = await this.findOne(id);

    reservation.statut = ReservationStatut.ANNULEE;

    if (reservation.chambre) {
      reservation.chambre.statut = ChambreStatut.DISPONIBLE;
      await this.chambreRepo.save(reservation.chambre);
    }

    await this.repo.save(reservation);

    return { message: 'Réservation annulée avec succès' };
  }

  async terminer(id: number) {
    const reservation = await this.findOne(id);

    reservation.statut = ReservationStatut.TERMINEE;

    if (reservation.chambre) {
      reservation.chambre.statut = ChambreStatut.DISPONIBLE;
      await this.chambreRepo.save(reservation.chambre);
    }

    await this.repo.save(reservation);

    return { message: 'Réservation terminée avec succès' };
  }

  async remove(id: number) {
    const reservation = await this.findOne(id);
    await this.repo.remove(reservation);
    return { message: 'Réservation supprimée avec succès' };
  }

  async checkIn(id: number) {
    const reservation = await this.repo.findOne({
      where: { id },
      relations: ['chambre'],
    });

    if (!reservation) {
      throw new NotFoundException(`Reservation ${id} introuvable`,);
    }
    if (reservation.statut === ReservationStatut.CHECK_IN) {
      throw new BadRequestException(
        'Client déjà check-in',
      );
    }

    if (reservation.statut === ReservationStatut.ANNULEE) {
      throw new BadRequestException('Réservation annulée',);
    }

    const today = new Date();

    if (today < reservation.dateArrivee) {
      throw new BadRequestException(
        'Check-in impossible avant la date arrivée',
      );
    }

    reservation.statut = ReservationStatut.CHECK_IN;
    reservation.chambre.statut = ChambreStatut.OCCUPEE;
    reservation.dateCheckIn = new Date();
    await this.chambreRepo.save(reservation.chambre,);

    return this.repo.save(reservation,);
  }

  async checkOut(id: number) {
    const reservation =
      await this.repo.findOne({
        where: { id },
        relations: ['chambre'],
      });
    if (!reservation) {
      throw new NotFoundException(`Reservation ${id} introuvable`,);
    }
    if (reservation.statut !== ReservationStatut.CHECK_IN) {
      throw new BadRequestException(
        'Le client doit être check-in',
      );
    }
    // LIBERER CHAMBRE
    reservation.chambre.statut = ChambreStatut.DISPONIBLE;
    await this.chambreRepo.save(
      reservation.chambre,
    );
    // TERMINER RESERVATION
    reservation.statut = ReservationStatut.TERMINEE;
    reservation.dateCheckOut = new Date();
    return this.repo.save(
      reservation,
    );
  }

  async search(dateDebut: string, dateFin: string) {
    return this.repo.find({
      relations: ['client', 'chambre'],
      where: {
        dateArrivee: Between(new Date(dateDebut), new Date(dateFin)),
      },
      order: { id: 'DESC' },
    });
  }

  async getChambresDisponibles(
    dateDebut: string,
    dateFin: string,
  ) {
    const start = new Date(dateDebut);
    const end = new Date(dateFin);
    // CHAMBRES
    const chambres =
      await this.chambreRepo.find({
        where: {
          statut: Not(
            ChambreStatut.MAINTENANCE,
          ),
        },
      });

    // RESERVATIONS CONFLICT
    const reservations = await this.repo
      .createQueryBuilder('reservation')
      .leftJoinAndSelect('reservation.chambre', 'chambre',)
      .where(` reservation.dateArrivee < :end AND reservation.dateDepart > :start `,
        {
          start,
          end,
        },
      )
      .andWhere(
        ` reservation.statut NOT IN (:...statuts) `,
        {
          statuts: [
            'TERMINEE',
            'ANNULEE',
          ],
        },
      ).getMany();
    // MAP CONFLITS
    const conflitsMap = new Map<number, Reservation[]>();

    for (const reservation of reservations) {

      const chambreId = reservation.chambre.id;

      if (!conflitsMap.has(chambreId)) {
        conflitsMap.set(chambreId, []);
      }

      conflitsMap
        .get(chambreId)!
        .push(reservation);
    }

    const disponibles: any[] = [];
    const presqueDisponibles: any[] = [];
    const occupees: any[] = [];

    for (const chambre of chambres) {

      const conflits = conflitsMap.get(chambre.id) || [];

      // AUCUN CONFLIT
      if (conflits.length === 0) {
        disponibles.push(chambre);
        continue;
      }

      // DERNIERE DATE DEPART
      const dernierDepart =
        conflits.reduce((latest, current) => {

          return new Date(
            current.dateDepart,
          ) >
            new Date(latest.dateDepart)
            ? current
            : latest;
        });

      const dispoLe = dernierDepart.dateDepart;

      const diff =
        Math.ceil((new Date(dispoLe).getTime() - start.getTime()) / (1000 * 60 * 60 * 24),);
      // BIENTOT LIBRE
      if (diff <= 2) {
        presqueDisponibles.push({
          ...chambre,
          disponibleLe: dispoLe,
          conflits,
        });
      } else {
        occupees.push({
          ...chambre,
          disponibleLe: dispoLe,
          conflits,
        });
      }
    }

    return {
      disponibles,
      presqueDisponibles,
      occupees,
    };
  }

  async findActives() {
    const today = new Date();
    const reservations =
      await this.repo.find({
        relations: [
          'client',
          'chambre',
        ],
        where: [
          { statut: ReservationStatut.EN_ATTENTE, },
          { statut: ReservationStatut.CONFIRMEE, },
          { statut: ReservationStatut.CHECK_IN, },
        ],
        order: {
          dateArrivee: 'ASC',
        },
      });

    return reservations.map(
      (reservation) => {
        const depart = new Date(reservation.dateDepart,);
        const arrivee = new Date(reservation.dateArrivee,);
        const isTodayArrival = today.toDateString() === arrivee.toDateString();
        const isLate = reservation.statut === ReservationStatut.CHECK_IN && depart < today;
        const joursRestants = Math.ceil((depart.getTime() - today.getTime()) / (1000 * 60 * 60 * 24),
        );
        return {
          ...reservation,
          isTodayArrival,
          isLate,
          joursRestants,
        };
      },
    );
  }

  async findHistorique() {
    return this.repo.find({
      relations: [
        'client',
        'chambre',
      ],
      where: [
        {
          statut: ReservationStatut.TERMINEE,
        },
        { statut: ReservationStatut.ANNULEE, },
        { statut: ReservationStatut.NO_SHOW, },
      ],
    });
  }
}