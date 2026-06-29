import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AuthService } from '../../core/services/auth';

@Component({
  selector: 'app-admin-layout',
  imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './admin-layout.html',
  styleUrl: './admin-layout.scss',
})
export class AdminLayout {
  sidebarCollapsed = false;

  menuItems = [
    {
      label: 'Dashboard',
      icon: 'fa-solid fa-chart-pie',
      route: '/admin/dashboard',
    },
    {
      label: 'Chambres',
      icon: 'fa-solid fa-bed',
      route: '/admin/chambres',
    },
    {
      label: 'Clients',
      icon: 'fa-solid fa-users',
      route: '/admin/clients',
    },
    {
      label: 'Réservations',
      icon: 'fa-solid fa-calendar-check',
      route: '/admin/reservations',
    },
    {
      label: 'Factures',
      icon: 'fa-solid fa-file-invoice-dollar',
      route: '/admin/factures',
    },
    {
      label: 'Personnel',
      icon: 'fa-solid fa-user-tie',
      route: '/admin/personnel',
    },
    {
      label: 'Stock matériel',
      icon: 'fa-solid fa-boxes-stacked',
      route: '/admin/stock-materiel',
    },
    {
      label: 'Commandes client',
      icon: 'fa-solid fa-bell-concierge',
      route: '/admin/commandes-client',
    },
  ];

  constructor(
    private readonly authService: AuthService,
    private readonly router: Router,
  ) {}

  toggleSidebar() {
    this.sidebarCollapsed = !this.sidebarCollapsed;
  }

  logout() {
    this.authService.logout();
    this.router.navigate(['/auth/login']);
  }

  get user() {
    if (typeof localStorage === 'undefined') return null;

    const raw = localStorage.getItem('hotel_user');
    return raw ? JSON.parse(raw) : null;
  }
}