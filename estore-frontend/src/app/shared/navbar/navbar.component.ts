import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-navbar',
  template: `
    <nav class="navbar navbar-expand-lg navbar-dark bg-primary">
      <div class="container">
        <a class="navbar-brand fw-bold" routerLink="/">
          <i class="bi bi-shop me-2"></i>E-Store
        </a>
        <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
          <span class="navbar-toggler-icon"></span>
        </button>
        <div class="collapse navbar-collapse" id="navbarNav">
          <ul class="navbar-nav me-auto">
            <li class="nav-item">
              <a class="nav-link" routerLink="/catalog" routerLinkActive="active">
                <i class="bi bi-grid me-1"></i>Catalogue
              </a>
            </li>
          </ul>
          <ul class="navbar-nav">
            <ng-container *ngIf="authService.isLoggedIn; else notLogged">
              <li class="nav-item">
                <a class="nav-link" routerLink="/cart" routerLinkActive="active">
                  <i class="bi bi-cart3 me-1"></i>Panier
                </a>
              </li>
              <li class="nav-item">
                <a class="nav-link" routerLink="/orders" routerLinkActive="active">
                  <i class="bi bi-receipt me-1"></i>Commandes
                </a>
              </li>
              <li class="nav-item">
                <a class="nav-link" routerLink="/profile" routerLinkActive="active">
                  <i class="bi bi-person me-1"></i>Profil
                </a>
              </li>
              <li class="nav-item">
                <a class="nav-link" style="cursor:pointer" (click)="logout()">
                  <i class="bi bi-box-arrow-right me-1"></i>Déconnexion
                </a>
              </li>
              <li class="nav-item">
                <span class="nav-link text-warning">
                  <i class="bi bi-person-circle me-1"></i>{{ authService.currentUser?.firstName }}
                </span>
              </li>
            </ng-container>
            <ng-template #notLogged>
              <li class="nav-item">
                <a class="nav-link" routerLink="/login" routerLinkActive="active">
                  <i class="bi bi-box-arrow-in-right me-1"></i>Connexion
                </a>
              </li>
              <li class="nav-item">
                <a class="nav-link" routerLink="/register" routerLinkActive="active">
                  <i class="bi bi-person-plus me-1"></i>Inscription
                </a>
              </li>
            </ng-template>
          </ul>
        </div>
      </div>
    </nav>
  `
})
export class NavbarComponent {
  constructor(public authService: AuthService, private router: Router) {}

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/']);
  }
}
