import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { ReservationsService } from '../../../core/services/reservations';
import { ClientsService } from '../../../core/services/clients';

import { GlobalFilterPipe } from '../../../pipes/global-search-pipe';
import { GlobalSortPipe } from '../../../pipes/global-sort-pipe';
import { FlatpickrDirective, provideFlatpickrDefaults } from 'angularx-flatpickr';

import { ReservationStatut } from '../../../core/model/reservation.model';

declare var bootstrap: any;


@Component({
  selector: 'app-reservations',
  standalone: true,
  imports: [CommonModule, FormsModule, GlobalFilterPipe, GlobalSortPipe, FlatpickrDirective],
  providers: [provideFlatpickrDefaults()],
  templateUrl: './reservations.html',
  styleUrl: './reservations.scss',
})
export class Reservations implements OnInit {
  reservations: any[] = [];
  ReservationStatut = ReservationStatut;

  form: any = {
    clientId: null,
    chambreId: null,
    dateArrivee: null,
    dateDepart: null,
    nombrePersonnes: 1,
    statut: ReservationStatut.CONFIRMEE
  };

  selectedId: number | null = null;

  searchText: string = '';

  page = 1;
  pageSize = 9;

  dateRange: any = [];

  dateDebut = '';
  dateFin = '';

  chambresDisponibles: any[] = [];

  chambresPresqueDisponibles: any[] = [];

  selectedChambreId: number | null = null;

  sortKey: string = 'dateArrivee';
  sortOrder: 'asc' | 'desc' = 'asc';

  personnesOptions = [1, 2, 3, 4, 5, 6];

  clients: any[] = [];
  selectedClientId: number | null = null;

  today = new Date().toISOString().split('T')[0];
  private modalListener: any;

  tab: string = 'actives';

  statutFilter: string = '';

  reservationsActivesCount = 0;
  clientsPresentsCount = 0;
  arrivalsTodayCount = 0;
  overstayCount = 0;

  constructor(
    private readonly reservationsService: ReservationsService,
    private readonly clientService: ClientsService,
    private cdr: ChangeDetectorRef
  ) { }

  ngOnInit(): void {
    this.load();
    this.loadClients();
    this.initModalReset();
  }

  load() {
    this.reservationsService.getAll().subscribe((res: any) => {
      this.reservations = res;
      this.calculateStats();
      this.cdr.detectChanges();
    });
  }

  changeTab(tab: string) {
    this.tab = tab;
  }

  resetForm() {
    this.selectedId = null;

    this.form = {
      clientId: null,
      chambreId: null,
      dateArrivee: null,
      dateDepart: null,
      nombrePersonnes: 1,
      statut: ReservationStatut.CONFIRMEE
    };

    this.dateRange = [];
    this.dateDebut = '';
    this.dateFin = '';
    this.chambresDisponibles = [];
    this.chambresPresqueDisponibles = [];
    this.selectedChambreId = null;
  }

  initModalReset() {
    const modalEl = document.getElementById('reservationModal');

    if (!modalEl) return;

    this.modalListener = () => {
      this.resetForm();
    };

    modalEl.addEventListener('hidden.bs.modal', this.modalListener);
  }

  ngOnDestroy() {
    const modalEl = document.getElementById('reservationModal');

    if (modalEl && this.modalListener) {
      modalEl.removeEventListener('hidden.bs.modal', this.modalListener);
    }
  }

  toggleSort(key: string) {
    if (this.sortKey === key) {
      this.sortOrder = this.sortOrder === 'asc' ? 'desc' : 'asc';
    } else {
      this.sortKey = key;
      this.sortOrder = 'asc';
    }
  }

  openCreate() {
    this.selectedId = null;

    this.form = {
      clientId: null,
      chambreId: null,
      dateArrivee: null,
      dateDepart: null,
      nombrePersonnes: 1,
      statut: ReservationStatut.CONFIRMEE
    };

    new bootstrap.Modal(
      document.getElementById('reservationModal'),
    ).show();
  }

  closeModal() {
    bootstrap.Modal.getInstance(document.getElementById('reservationModal',),)?.hide();
  }

  edit(reservation: any) {
    this.selectedId = reservation.id;

    this.form = {
      ...reservation,
    };

    new bootstrap.Modal(
      document.getElementById('reservationModal'),
    ).show();
  }

  buildPayload() {
    if (!this.dateDebut || !this.dateFin) {
      throw new Error('Dates invalides');
    }

    return {
      clientId: this.form.clientId,
      chambreId: this.form.chambreId,
      dateArrivee: this.dateDebut,
      dateDepart: this.dateFin,
      nombrePersonnes: Number(this.form.nombrePersonnes),
      statut: this.form.statut ?? 'CONFIRMEE'
    };
  }

  saveReservation(payload: any) {
    if (this.selectedId) {
      this.reservationsService
        .update(
          this.selectedId,
          payload,
        )
        .subscribe(() => {
          this.load();
          this.closeModal();
        });
    } else {
      this.reservationsService
        .create(payload)
        .subscribe(() => {
          this.load();
          this.closeModal();
        });
    }
  }

  save() {
    // ✅ CLIENT EXISTANT
    if (this.selectedClientId) {
      const payload = {
        ...this.buildPayload(),
        clientId: this.selectedClientId,
      };
      this.saveReservation(payload);
      return;
    }

    // ✅ NOUVEAU CLIENT
    const clientPayload = {
      nom: this.form.nom,
      prenom: this.form.prenom,
      email: this.form.email,
      telephone: this.form.telephone,
      adresse: this.form.adresse,
      pieceIdentite: this.form.pieceIdentite,
    };
    this.clientService.create(clientPayload).subscribe({
      next: (client: any) => {
        const payload = {
          ...this.buildPayload(),
          clientId: client.id,
        };
        this.saveReservation(payload);
      },
      error: (err) => {
        console.error(err);
      },
    });
  }

  remove(id: number) {
    if (!confirm('Supprimer cette réservation ?')) {
      return;
    }

    this.reservationsService.delete(id).subscribe(() => {
      this.load();
    });
  }

  getNestedValue(obj: any, path: string) {
    return path
      .split('.')
      .reduce((o, key) => o?.[key], obj);
  }

  get filteredReservations() {
    return this.reservations
      .filter((r: any) =>
        [r.client.nom, r.client.prenom, r.chambre.numero, r.statut, r.montantTotal]
          .join(' ')
          .toLowerCase()
          .includes(this.searchText.toLowerCase())
      )
      .sort((a: any, b: any) => {
        const valueA = this.getNestedValue(a, this.sortKey);
        const valueB = this.getNestedValue(b, this.sortKey);

        if (typeof valueA === 'number') {
          return this.sortOrder === 'asc'
            ? valueA - valueB
            : valueB - valueA;
        }

        return this.sortOrder === 'asc'
          ? String(valueA).localeCompare(String(valueB))
          : String(valueB).localeCompare(String(valueA));
      });
  }

  get paginatedReservations() {
    const start = (this.page - 1) * this.pageSize;
    return this.filteredReservations.slice(start, start + this.pageSize);
  }

  get totalPages() {
    return Math.ceil(this.filteredReservations.length / this.pageSize);
  }

  nextPage() {
    if (this.page < this.totalPages) {
      this.page++;
    }
  }

  prevPage() {
    if (this.page > 1) {
      this.page--;
    }
  }

  onDateChange() {
    if (!this.dateRange || typeof this.dateRange !== 'string') return;
    const parts = this.dateRange.split(' to ');
    if (parts.length !== 2) return;
    const [start, end] = parts;
    this.dateDebut = start;
    this.dateFin = end;
    this.search();
  }

  formatDate(date: Date) {
    return date.toISOString().split('T')[0];
  }

  search() {
    // this.reservationsService
    //   .search(this.dateDebut, this.dateFin)
    //   .subscribe((res: any) => {
    //     this.reservations = res;
    //     this.cdr.detectChanges();
    //   });

    this.chambresDisponibles = [];
    this.chambresPresqueDisponibles = [];

    this.reservationsService
      .getChambresDisponibles(this.dateDebut, this.dateFin)
      .subscribe((res: any) => {
        console.log(res);
        this.chambresDisponibles = res.disponibles;
        this.chambresPresqueDisponibles = res.presqueDisponibles;
        this.cdr.detectChanges();

      });
  }

  loadClients() {
    this.clientService.getAll().subscribe((res: any) => {
      this.clients = res;
      this.cdr.detectChanges();
    });
  }

  onClientChange() {
    const client = this.clients.find(c => c.id === this.form.clientId);
    this.selectedClientId = this.form.clientId;
    if (client) {
      this.form.nom = client.nom;
      this.form.prenom = client.prenom;
      this.form.email = client.email;
      this.form.telephone = client.telephone;
      this.form.adresse = client.adresse;
      this.form.pieceIdentite = client.pieceIdentite;
    } else {
      this.form.nom = '';
      this.form.prenom = '';
      this.form.email = '';
      this.form.telephone = '';
      this.form.adresse = '';
      this.form.pieceIdentite = '';
    }
  }

  selectChambre(chambre: any) {
    this.selectedChambreId = chambre.id;
    this.form.chambreId = chambre.id;
  }

  getChambreClass(chambre: any, selectedChambreId: number | null) {
    return {
      'border border-secondary bg-light': chambre.id !== selectedChambreId,
      'border border-primary bg-primary': chambre.id === selectedChambreId,
    };
  }

  checkIn(id: number) {
    if (!confirm('Confirmer le check-in ?')) {
      return;
    }

    this.reservationsService.checkIn(id).subscribe(() => {
      this.load();
    });
  }

  checkOut(id: number) {
    if (!confirm('Confirmer le check-out ?')) {
      return;
    }

    this.reservationsService.checkOut(id).subscribe(() => {
      this.load();
    });
  }

  calculateStats() {
    const today = new Date().toISOString().split('T')[0];
    this.reservationsActivesCount = this.reservations.filter(r => r.statut === 'CHECK_IN').length;
    this.clientsPresentsCount = this.reservations.filter(r => r.statut === 'CHECK_IN').length;
    this.arrivalsTodayCount = this.reservations.filter(r => r.dateArrivee?.startsWith(today)).length;
    this.overstayCount = this.reservations.filter(r => r.statut === 'CHECK_IN' && new Date(r.dateDepart) < new Date()).length;
  }
}