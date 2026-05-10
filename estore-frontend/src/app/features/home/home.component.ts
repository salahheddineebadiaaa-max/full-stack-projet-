import { Component } from '@angular/core';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-home',
  template: `
    <div class="text-center py-5">
      <h1 class="display-4 fw-bold text-primary mb-3">
        <i class="bi bi-shop"></i> Bienvenue sur E-Store
      </h1>
      <p class="lead text-muted mb-4">
        Votre boutique en ligne pour l'informatique, les livres, le sport et l'électronique.
      </p>
      <div class="d-flex justify-content-center gap-3">
        <a routerLink="/catalog" class="btn btn-primary btn-lg">
          <i class="bi bi-grid me-2"></i>Voir le catalogue
        </a>
        <a *ngIf="!authService.isLoggedIn" routerLink="/register" class="btn btn-outline-primary btn-lg">
          <i class="bi bi-person-plus me-2"></i>Créer un compte
        </a>
      </div>
    </div>

    <div class="row mt-5 g-4">
      <div class="col-md-4">
        <div class="card text-center p-4 h-100">
          <i class="bi bi-laptop display-3 text-primary mb-3"></i>
          <h5>Large Catalogue</h5>
          <p class="text-muted">Des produits variés dans plusieurs catégories.</p>
        </div>
      </div>
      <div class="col-md-4">
        <div class="card text-center p-4 h-100">
          <i class="bi bi-cart-check display-3 text-success mb-3"></i>
          <h5>Panier & Commande</h5>
          <p class="text-muted">Ajoutez, modifiez et validez vos achats facilement.</p>
        </div>
      </div>
      <div class="col-md-4">
        <div class="card text-center p-4 h-100">
          <i class="bi bi-star display-3 text-warning mb-3"></i>
          <h5>Avis Clients</h5>
          <p class="text-muted">Consultez et partagez votre expérience produit.</p>
        </div>
      </div>
    </div>
  `
})
export class HomeComponent {
  constructor(public authService: AuthService) {}
}
