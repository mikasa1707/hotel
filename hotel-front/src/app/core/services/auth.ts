import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { tap } from 'rxjs';

import { ApiService } from './api';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  constructor(
    private readonly http: HttpClient,
    private readonly api: ApiService,
  ) {}

  login(payload: { email: string; password: string }) {
    return this.http
      .post<{
        accessToken: string;
        user: {
          id: number;
          nom: string;
          prenom: string;
          email: string;
          role: string;
        };
      }>(`${this.api.baseUrl}/auth/login`, payload)
      .pipe(
        tap((res) => {
          localStorage.setItem('hotel_token', res.accessToken);
          localStorage.setItem('hotel_user', JSON.stringify(res.user));
        }),
      );
  }

  logout() {
    localStorage.removeItem('hotel_token');
    localStorage.removeItem('hotel_user');
  }

  isLoggedIn(): boolean {
    return typeof localStorage !== 'undefined' && !!localStorage.getItem('hotel_token');
  }
}