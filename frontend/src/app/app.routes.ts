import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth-guard';
import { adminGuard } from './core/guards/admin-guard';

export const routes: Routes = [
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  {
    path: 'login',
    loadComponent: () => import('./features/auth/login/login').then(m => m.LoginComponent)
  },
  {
    path: 'register',
    loadComponent: () => import('./features/auth/register/register').then(m => m.RegisterComponent)
  },
  {
    path: '',
    loadComponent: () => import('./shared/components/layout/layout').then(m => m.LayoutComponent),
    canActivate: [authGuard],
    children: [
      {
        path: 'dashboard',
        canActivate: [adminGuard],
        loadComponent: () => import('./features/dashboard/dashboard').then(m => m.DashboardComponent)
      },
      {
        path: 'cars',
        loadComponent: () => import('./features/cars/cars').then(m => m.CarsComponent)
      },
      {
        path: 'reservations',
        loadComponent: () => import('./features/reservations/reservations').then(m => m.ReservationsComponent)
      },
      {
        path: 'clients',
        canActivate: [adminGuard],
        loadComponent: () => import('./features/clients/clients').then(m => m.ClientsComponent)
      },
      {
        path: 'payments',
        canActivate: [adminGuard],
        loadComponent: () => import('./features/payments/payments').then(m => m.PaymentsComponent)
      },
    ]
  },
  { path: '**', redirectTo: '/login' }
];