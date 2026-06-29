import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

import { ApiService } from './api';

@Injectable({
  providedIn: 'root',
})
export class ChambresService {
  constructor(
    private readonly http: HttpClient,
    private readonly api: ApiService,
  ) {}

  getAll() {
    return this.http.get(`${this.api.baseUrl}/chambres`);
  }

  create(data: any) {
    return this.http.post(`${this.api.baseUrl}/chambres`, data);
  }

  update(id: number, data: any) {
    return this.http.patch(
      `${this.api.baseUrl}/chambres/${id}`,
      data,
    );
  }

  delete(id: number) {
    return this.http.delete(
      `${this.api.baseUrl}/chambres/${id}`,
    );
  }

  uploadImage(file: File) {
    const formData = new FormData();

    formData.append('file', file);

    return this.http.post<{
      image: string;
    }>(
      `${this.api.baseUrl}/chambres/upload`,
      formData,
    );
  }
}