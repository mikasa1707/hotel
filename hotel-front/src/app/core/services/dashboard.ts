import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class DashboardService {
  private api =
    'http://localhost:3000/dashboard';

  constructor(
    private readonly http: HttpClient,
  ) {}

  stats() {
    return this.http.get(
      `${this.api}/stats`,
    );
  }
}