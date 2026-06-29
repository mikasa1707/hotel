import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

import { ApiService } from './api';

@Injectable({
  providedIn: 'root',
})
export class PersonnelsService {
  constructor(
    private readonly http: HttpClient,
    private readonly api: ApiService,
  ) { }

  getAll() {
    return this.http.get(`${this.api.baseUrl}/personnels`);
  }

  create(data: any) {
    return this.http.post(`${this.api.baseUrl}/personnels`, data);
  }

  update(id: number, data: any) {
    return this.http.patch(
      `${this.api.baseUrl}/personnels/${id}`,
      data,
    );
  }

  delete(id: number) {
    return this.http.delete(
      `${this.api.baseUrl}/personnels/${id}`,
    );
  }

  getOne(id: number) {
    return this.http.get(
      `${this.api.baseUrl}/personnels/${id}`,
    );
  }
}
