import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Chambre, ChambreStatut } from '../chambres/entities/chambre.entity';
import { Client } from '../clients/entities/client.entity';
import { Reservation } from '../reservations/entities/reservation.entity';
import { Facture, FactureStatut } from '../factures/entities/facture.entity';
import { Materiel } from '../stock-materiel/entities/materiel.entity';
import { CommandeClient, CommandeClientStatut } from '../commandes-client/entities/commande-client.entity';

@Injectable()
export class DashboardService {
  constructor(
    @InjectRepository(Chambre)
    private readonly chambreRepo: Repository<Chambre>,

    @InjectRepository(Client)
    private readonly clientRepo: Repository<Client>,

    @InjectRepository(Reservation)
    private readonly reservationRepo: Repository<Reservation>,

    @InjectRepository(Facture)
    private readonly factureRepo: Repository<Facture>,

    @InjectRepository(Materiel)
    private readonly materielRepo: Repository<Materiel>,

    @InjectRepository(CommandeClient)
    private readonly commandeRepo: Repository<CommandeClient>,
  ) {}

  async stats() {
    const [
      totalChambres,
      chambresDisponibles,
      chambresOccupees,
      totalClients,
      totalReservations,
      facturesNonPayees,
      commandesNouvelles,
      stockBas,
    ] = await Promise.all([
      this.chambreRepo.count(),
      this.chambreRepo.count({ where: { statut: ChambreStatut.DISPONIBLE } }),
      this.chambreRepo.count({ where: { statut: ChambreStatut.OCCUPEE } }),
      this.clientRepo.count(),
      this.reservationRepo.count(),
      this.factureRepo.count({ where: { statut: FactureStatut.NON_PAYEE } }),
      this.commandeRepo.count({ where: { statut: CommandeClientStatut.NOUVELLE } }),
      this.materielRepo
        .createQueryBuilder('materiel')
        .where('materiel.quantite <= materiel.seuilMinimum')
        .getCount(),
    ]);

    const chiffreAffaires = await this.factureRepo
      .createQueryBuilder('facture')
      .select('COALESCE(SUM(facture.montantPaye), 0)', 'total')
      .getRawOne<{ total: string }>();

    return {
      totalChambres,
      chambresDisponibles,
      chambresOccupees,
      totalClients,
      totalReservations,
      facturesNonPayees,
      commandesNouvelles,
      stockBas,
      chiffreAffaires: Number(chiffreAffaires?.total ?? 0),
    };
  }
}