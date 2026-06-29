import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth-guard';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./layouts/public-layout/public-layout').then(
        (m) => m.PublicLayout,
      ),
    children: [
      {
        path: '',
        loadComponent: () =>
          import('./pages/public/home/home').then((m) => m.Home),
      },
      {
        path: 'chambres',
        loadComponent: () =>
          import('./pages/public/chambres-public/chambres-public').then(
            (m) => m.ChambresPublic,
          ),
      },
      {
        path: 'reservation',
        loadComponent: () =>
          import('./pages/public/reservation-public/reservation-public').then(
            (m) => m.ReservationPublic,
          ),
      },
      {
        path: 'contact',
        loadComponent: () =>
          import('./pages/public/contact/contact').then((m) => m.Contact),
      },
    ],
  },
  {
    path: 'auth/login',
    loadComponent: () =>
      import('./pages/auth/login/login').then((m) => m.Login),
  },
  {
    path: 'admin',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./layouts/admin-layout/admin-layout').then(
        (m) => m.AdminLayout,
      ),
    children: [
      {
        path: '',
        redirectTo: 'dashboard',
        pathMatch: 'full',
      },
      {
        path: 'dashboard',
        loadComponent: () =>
          import('./pages/admin/dashboard/dashboard').then((m) => m.Dashboard),
      },
      {
        path: 'chambres',
        loadComponent: () =>
          import('./pages/admin/chambres/chambres').then((m) => m.Chambres),
      },
      {
        path: 'clients',
        loadComponent: () =>
          import('./pages/admin/clients/clients').then((m) => m.Clients),
      },
      {
        path: 'reservations',
        loadComponent: () =>
          import('./pages/admin/reservations/reservations').then(
            (m) => m.Reservations,
          ),
      },
      {
        path: 'factures',
        loadComponent: () =>
          import('./pages/admin/factures/factures').then((m) => m.Factures),
      },
      {
        path: 'personnel',
        loadComponent: () =>
          import('./pages/admin/personnel/personnel').then((m) => m.Personnel),
      },
      {
        path: 'stock-materiel',
        loadComponent: () =>
          import('./pages/admin/stock-materiel/stock-materiel').then(
            (m) => m.StockMateriel,
          ),
      },
      {
        path: 'commandes-client',
        loadComponent: () =>
          import('./pages/admin/commandes-client/commandes-client').then(
            (m) => m.CommandesClient,
          ),
      },
    ],
  },
];