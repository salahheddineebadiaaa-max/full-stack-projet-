import { Component, OnInit } from '@angular/core';
import { AuthService, User } from '../../core/services/auth.service';

@Component({
  selector: 'app-profile',
  template: `
    <div class="page-header">
      <h2><i class="bi bi-person me-2"></i>Mon Profil</h2>
    </div>

    <div *ngIf="message" class="alert"
         [ngClass]="messageType === 'success' ? 'alert-success' : 'alert-danger'">
      {{ message }}
    </div>

    <div class="row" *ngIf="user">
      <div class="col-md-6">
        <div class="card">
          <div class="card-header bg-white">
            <h5 class="mb-0"><i class="bi bi-person-circle me-2"></i>Informations personnelles</h5>
          </div>
          <div class="card-body">
            <div class="mb-3">
              <label class="form-label text-muted">Nom complet</label>
              <p class="fw-bold fs-5">{{ user.firstName }} {{ user.lastName }}</p>
            </div>
            <div class="mb-3">
              <label class="form-label text-muted">Email</label>
              <p>{{ user.email }}</p>
            </div>
          </div>
        </div>
      </div>

      <div class="col-md-6">
        <div class="card">
          <div class="card-header bg-white">
            <h5 class="mb-0"><i class="bi bi-geo-alt me-2"></i>Profil & Adresse</h5>
          </div>
          <div class="card-body">
            <form (ngSubmit)="saveProfile()">
              <div class="mb-3">
                <label for="phone" class="form-label">Téléphone</label>
                <input type="text" class="form-control" id="phone" [(ngModel)]="profile.phone" name="phone"
                       placeholder="0612345678">
              </div>
              <div class="mb-3">
                <label for="address" class="form-label">Adresse</label>
                <input type="text" class="form-control" id="address" [(ngModel)]="profile.address" name="address"
                       placeholder="12 Rue...">
              </div>
              <div class="row">
                <div class="col-md-6 mb-3">
                  <label for="city" class="form-label">Ville</label>
                  <input type="text" class="form-control" id="city" [(ngModel)]="profile.city" name="city"
                         placeholder="Casablanca">
                </div>
                <div class="col-md-6 mb-3">
                  <label for="country" class="form-label">Pays</label>
                  <input type="text" class="form-control" id="country" [(ngModel)]="profile.country" name="country"
                         placeholder="Maroc">
                </div>
              </div>
              <button type="submit" class="btn btn-primary">
                <i class="bi bi-check-lg me-1"></i>Enregistrer
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  `
})
export class ProfileComponent implements OnInit {
  user: User | null = null;
  profile = { phone: '', address: '', city: '', country: '' };
  message = '';
  messageType = 'success';

  constructor(private authService: AuthService) {}

  ngOnInit(): void {
    this.user = this.authService.currentUser;
    if (this.user?.profile) {
      this.profile = {
        phone: this.user.profile.phone || '',
        address: this.user.profile.address || '',
        city: this.user.profile.city || '',
        country: this.user.profile.country || ''
      };
    }
  }

  saveProfile(): void {
    if (!this.user) return;
    this.authService.updateProfile(this.user.id, this.profile).subscribe({
      next: (updatedUser) => {
        this.user = updatedUser;
        this.message = 'Profil mis à jour avec succès !';
        this.messageType = 'success';
      },
      error: () => {
        this.message = 'Erreur lors de la mise à jour';
        this.messageType = 'danger';
      }
    });
  }
}
