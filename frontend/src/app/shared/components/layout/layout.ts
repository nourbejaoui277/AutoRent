import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatMenuModule } from '@angular/material/menu';
import { MatDividerModule } from '@angular/material/divider';
import { AuthService } from '../../../core/services/auth';

@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatToolbarModule,
    MatSidenavModule,
    MatListModule,
    MatIconModule,
    MatButtonModule,
    MatMenuModule,
    MatDividerModule,
  ],
  templateUrl: './layout.html',
  styleUrl: './layout.scss'
})
export class LayoutComponent {
  isExpanded = true;

  constructor(public authService: AuthService, private router: Router) {}

  get menuItems() {
    const items = [
      { label: 'Dashboard', icon: 'dashboard', route: '/dashboard', adminOnly: true },
      { label: 'Cars', icon: 'directions_car', route: '/cars', adminOnly: false },
      { label: 'Reservations', icon: 'event_available', route: '/reservations', adminOnly: false },
      { label: 'Clients', icon: 'people', route: '/clients', adminOnly: true },
      { label: 'Payments', icon: 'payments', route: '/payments', adminOnly: true },
    ];

    return this.authService.isAdmin
      ? items
      : items.filter(item => !item.adminOnly);
  }

  logout(): void {
    this.authService.logout();
  }
}