import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-register',
  template: `
    <div class="row justify-content-center">
      <div class="col-md-6">
        <div class="card shadow-sm">
          <div class="card-body p-4">
            <h3 class="card-title text-center mb-4">
              <i class="bi bi-person-plus me-2"></i>Inscription
            </h3>

            <div *ngIf="error" class="alert alert-danger">{{ error }}</div>
            <div *ngIf="success" class="alert alert-success">{{ success }}</div>

            <form (ngSubmit)="onSubmit()" #regForm="ngForm">
              <div class="row">
                <div class="col-md-6 mb-3">
                  <label for="firstName" class="form-label">Prénom *</label>
                  <input type="text" class="form-control" id="firstName" name="firstName"
                         [(ngModel)]="user.firstName" required placeholder="Votre prénom">
                </div>
                <div class="col-md-6 mb-3">
                  <label for="lastName" class="form-label">Nom *</label>
                  <input type="text" class="form-control" id="lastName" name="lastName"
                         [(ngModel)]="user.lastName" required placeholder="Votre nom">
                </div>
              </div>
              <div class="mb-3">
                <label for="email" class="form-label">Email *</label>
                <input type="email" class="form-control" id="email" name="email"
                       [(ngModel)]="user.email" required email placeholder="exemple@estore.com">
              </div>
              <div class="mb-3">
                <label for="password" class="form-label">Mot de passe * (min 6 caractères)</label>
                <input type="password" class="form-control" id="password" name="password"
                       [(ngModel)]="user.password" required minlength="6" placeholder="Votre mot de passe">
              </div>
              <button type="submit" class="btn btn-primary w-100" [disabled]="!regForm.valid || loading">
                <span *ngIf="loading" class="spinner-border spinner-border-sm me-2"></span>
                Créer mon compte
              </button>
            </form>

            <p class="text-center mt-3 mb-0">
              Déjà inscrit ? <a routerLink="/login">Se connecter</a>
            </p>
          </div>
        </div>
      </div>
    </div>
  `
})
export class RegisterComponent {
  user = { firstName: '', lastName: '', email: '', password: '' };
  error = '';
  success = '';
  loading = false;

  constructor(private authService: AuthService, private router: Router) {}

  onSubmit(): void {
    this.loading = true;
    this.error = '';
    this.success = '';
    this.authService.register(this.user).subscribe({
      next: () => {
        this.loading = false;
        this.success = 'Compte créé avec succès !';
        setTimeout(() => this.router.navigate(['/catalog']), 1000);
      },
      error: (err) => {
        this.loading = false;
        this.error = err.error?.error || 'Erreur lors de l\'inscription';
      }
    });
  }
}
