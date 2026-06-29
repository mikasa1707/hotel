import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

import { ApiService } from './api';

@Injectable({
  providedIn: 'root',
})
export class ReservationsService {

  constructor(
    private readonly http: HttpClient,
    private readonly api: ApiService,
  ) {}

  chambresDisponibles(
    dateDebut: string,
    dateFin: string,
  ) {
    return this.http.get(
      `${this.api.baseUrl}/chambres/disponibles`,
      {
        params: {
          dateDebut,
          dateFin,
        },
      },
    );
  }

  create(data: any) {
    return this.http.post(
      `${this.api.baseUrl}/reservations`,
      data,
    );
  }

  all() {
    return this.http.get(
      `${this.api.baseUrl}/reservations`,
    );
  }
  
  getAll() {
    return this.http.get(
      `${this.api.baseUrl}/reservations`,
    );
  }


  update(id: number, data: any) {
    return this.http.put(
      `${this.api.baseUrl}/reservations/${id}`,
      data,
    );
  }

  delete(id: number) {
    return this.http.delete(
      `${this.api.baseUrl}/reservations/${id}`,
    );
  }

  search(dateDebut: string, dateFin: string) {
    return this.http.get(
      `${this.api.baseUrl}/reservations/search`,
      {
        params: {
          dateArrivee: dateDebut,
          dateDepart: dateFin,
        },
      },
    );
  }

  getChambresDisponibles(dateDebut: string, dateFin: string) {
    return this.http.get(
      `${this.api.baseUrl}/reservations/chambres-disponibles`,
      {
        params: {
          dateArrivee: dateDebut,
          dateDepart: dateFin,
        },
      },
    );
  }

  checkIn(id: number) {
    return this.http.patch(
      `${this.api.baseUrl}/reservations/${id}/check-in`,
      {},
    );
  }

  checkOut(id: number) {
    return this.http.patch(
      `${this.api.baseUrl}/reservations/${id}/check-out`,
      {},
    );
  }
}