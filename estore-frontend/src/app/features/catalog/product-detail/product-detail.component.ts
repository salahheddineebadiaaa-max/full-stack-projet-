import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CatalogService, Product } from '../../../core/services/catalog.service';
import { CartService } from '../../../core/services/cart.service';
import { ReviewService, Review } from '../../../core/services/review.service';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-product-detail',
  template: `
    <div *ngIf="product" class="row">
      <!-- Image -->
      <div class="col-md-5">
        <img [src]="product.imageUrl || 'https://via.placeholder.com/500x400?text=Produit'"
             class="img-fluid rounded shadow-sm" [alt]="product.name">
      </div>

      <!-- Détails -->
      <div class="col-md-7">
        <nav aria-label="breadcrumb">
          <ol class="breadcrumb">
            <li class="breadcrumb-item"><a routerLink="/catalog">Catalogue</a></li>
            <li class="breadcrumb-item">{{ product.categoryName }}</li>
            <li class="breadcrumb-item active">{{ product.name }}</li>
          </ol>
        </nav>

        <h2 class="fw-bold">{{ product.name }}</h2>
        <span class="badge bg-secondary mb-2">{{ product.categoryName }}</span>
        <p class="text-muted mt-2">{{ product.description }}</p>

        <h3 class="text-primary fw-bold">{{ product.price | number:'1.2-2' }} MAD</h3>

        <span class="badge fs-6 mb-3"
              [ngClass]="product.stockQuantity > 0 ? 'bg-success' : 'bg-danger'">
          {{ product.stockQuantity > 0 ? 'En stock (' + product.stockQuantity + ' disponibles)' : 'Rupture de stock' }}
        </span>

        <div *ngIf="message" class="alert mt-2"
             [ngClass]="messageType === 'success' ? 'alert-success' : 'alert-danger'">
          {{ message }}
        </div>

        <div class="d-flex align-items-center gap-3 mt-3" *ngIf="authService.isLoggedIn">
          <div class="input-group" style="width:140px">
            <button class="btn btn-outline-secondary" (click)="quantity > 1 && quantity = quantity - 1">-</button>
            <input type="number" class="form-control text-center" [(ngModel)]="quantity" min="1">
            <button class="btn btn-outline-secondary" (click)="quantity = quantity + 1">+</button>
          </div>
          <button class="btn btn-primary btn-lg" [disabled]="!product.stockQuantity" (click)="addToCart()">
            <i class="bi bi-cart-plus me-2"></i>Ajouter au panier
          </button>
        </div>
        <div *ngIf="!authService.isLoggedIn" class="alert alert-info mt-3">
          <a routerLink="/login">Connectez-vous</a> pour ajouter au panier.
        </div>
      </div>
    </div>

    <!-- Avis -->
    <div class="mt-5" *ngIf="product">
      <h4><i class="bi bi-chat-dots me-2"></i>Avis clients ({{ reviews.length }})</h4>
      <hr>

      <!-- Formulaire avis -->
      <div *ngIf="authService.isLoggedIn" class="card mb-4">
        <div class="card-body">
          <h6>Laisser un avis</h6>
          <div class="mb-2">
            <label class="form-label">Note</label>
            <div>
              <span *ngFor="let s of [1,2,3,4,5]" style="cursor:pointer;font-size:1.5rem"
                    (click)="newReview.rating = s"
                    [class]="s <= newReview.rating ? 'star-filled' : 'star-empty'">
                <i class="bi bi-star-fill"></i>
              </span>
            </div>
          </div>
          <div class="mb-2">
            <textarea class="form-control" rows="3" placeholder="Votre commentaire..."
                      [(ngModel)]="newReview.comment"></textarea>
          </div>
          <button class="btn btn-primary btn-sm" (click)="submitReview()"
                  [disabled]="!newReview.rating">
            <i class="bi bi-send me-1"></i>Publier
          </button>
        </div>
      </div>

      <!-- Liste avis -->
      <div *ngFor="let review of reviews" class="card mb-2">
        <div class="card-body">
          <div class="d-flex justify-content-between">
            <strong>{{ review.authorName }}</strong>
            <small class="text-muted">{{ review.createdAt | date:'dd/MM/yyyy HH:mm' }}</small>
          </div>
          <div class="my-1">
            <span *ngFor="let s of [1,2,3,4,5]"
                  [class]="s <= review.rating ? 'star-filled' : 'star-empty'">
              <i class="bi bi-star-fill"></i>
            </span>
          </div>
          <p class="mb-0">{{ review.comment }}</p>
        </div>
      </div>
      <p *ngIf="reviews.length === 0" class="text-muted">Aucun avis pour ce produit.</p>
    </div>
  `
})
export class ProductDetailComponent implements OnInit {
  product: Product | null = null;
  reviews: Review[] = [];
  quantity = 1;
  message = '';
  messageType = 'success';
  newReview = { rating: 0, comment: '' };

  constructor(
    private route: ActivatedRoute,
    private catalogService: CatalogService,
    private cartService: CartService,
    private reviewService: ReviewService,
    public authService: AuthService
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.catalogService.getProduct(id).subscribe(p => this.product = p);
    this.reviewService.getReviewsByProduct(id).subscribe(r => this.reviews = r);
  }

  addToCart(): void {
    if (!this.authService.currentUser || !this.product) return;
    this.cartService.addToCart(this.authService.currentUser.id, this.product.id, this.quantity).subscribe({
      next: () => {
        this.message = 'Produit ajouté au panier !';
        this.messageType = 'success';
      },
      error: (err) => {
        this.message = err.error?.error || 'Erreur';
        this.messageType = 'danger';
      }
    });
  }

  submitReview(): void {
    if (!this.authService.currentUser || !this.product) return;
    const review = {
      productId: this.product.id,
      userId: this.authService.currentUser.id,
      authorName: this.authService.currentUser.firstName + ' ' + this.authService.currentUser.lastName,
      rating: this.newReview.rating,
      comment: this.newReview.comment
    };
    this.reviewService.createReview(review).subscribe({
      next: (r) => {
        this.reviews.unshift(r);
        this.newReview = { rating: 0, comment: '' };
      }
    });
  }
}
