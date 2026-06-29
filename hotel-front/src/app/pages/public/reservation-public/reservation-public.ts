import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { ReservationsService } from '../../../core/services/reservations';

import {
  CalendarMonthViewComponent,
  CalendarWeekViewComponent,
  CalendarDayViewComponent,
  CalendarEvent,
  CalendarView
} from 'angular-calendar';


import { startOfDay } from 'date-fns';

@Component({
  selector: 'app-reservation-public',
  imports: [CommonModule, FormsModule, CalendarMonthViewComponent, CalendarWeekViewComponent, CalendarDayViewComponent],
  templateUrl: './reservation-public.html',
  styleUrl: './reservation-public.scss',
})
export class ReservationPublic implements OnInit {
  dateDebut = '';
  dateFin = '';

  chambres: any[] = [];

  selectedChambre: any;

  form: any = {
    clientId: 1,
    nombrePersonnes: 1,
  };

  loading = false;

  view: CalendarView = CalendarView.Month;

  viewDate = new Date();

  CalendarView = CalendarView;

  events: CalendarEvent[] = [];

  constructor(
    private readonly reservationsService: ReservationsService,
  ) { }

  ngOnInit(): void {
    this.load();
  }

  load() {
    this.reservationsService
      .all()
      .subscribe((res: any) => {
        this.events = res.map((r: any) => ({
          title: `${r.client.nom} - Chambre ${r.chambre.numero}`,
          start: startOfDay(
            new Date(r.dateDebut),
          ),
          end: startOfDay(
            new Date(r.dateFin),
          ),
        }));
      });
  }

  rechercher() {
    this.loading = true;

    this.reservationsService
      .chambresDisponibles(
        this.dateDebut,
        this.dateFin,
      )
      .subscribe((res: any) => {
        this.chambres = res;
        this.loading = false;
      });
  }

  reserver(chambre: any) {
    this.selectedChambre = chambre;
  }

  confirmer() {
    this.reservationsService
      .create({
        dateDebut: this.dateDebut,
        dateFin: this.dateFin,
        chambreId: this.selectedChambre.id,
        clientId: this.form.clientId,
        nombrePersonnes:
          this.form.nombrePersonnes,
      })
      .subscribe(() => {
        alert('Réservation confirmée');

        this.selectedChambre = null;

        this.rechercher();
      });
  }
}