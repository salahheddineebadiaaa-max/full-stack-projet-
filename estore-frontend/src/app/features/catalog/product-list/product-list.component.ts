import { Component, OnInit } from '@angular/core';
import { CatalogService, Product, Category } from '../../../core/services/catalog.service';
import { CartService } from '../../../core/services/cart.service';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-product-list',
  template: `
    <div class="page-header d-flex justify-content-between align-items-center">
      <h2><i class="bi bi-grid me-2"></i>Catalogue</h2>
    </div>

    <!-- Filtres -->
    <div class="row mb-4">
      <div class="col-md-6">
        <div class="input-group">
          <span class="input-group-text"><i class="bi bi-search"></i></span>
          <input type="text" class="form-control" placeholder="Rechercher un produit..."
                 [(ngModel)]="searchKeyword" (keyup.enter)="search()">
          <button class="btn btn-primary" (click)="search()">Rechercher</button>
        </div>
      </div>
      <div class="col-md-4">
        <select class="form-select" [(ngModel)]="selectedCategoryId" (change)="filterByCategory()">
          <option [ngValue]="null">Toutes les catégories</option>
          <option *ngFor="let cat of categories" [ngValue]="cat.id">{{ cat.name }}</option>
        </select>
      </div>
      <div class="col-md-2">
        <button class="btn btn-outline-secondary w-100" (click)="resetFilters()">
          <i class="bi bi-arrow-counterclockwise me-1"></i>Réinitialiser
        </button>
      </div>
    </div>

    <div *ngIf="message" class="alert alert-success alert-dismissible fade show">
      {{ message }}
      <button type="button" class="btn-close" (click)="message=''"></button>
    </div>

    <!-- Produits -->
    <div class="row g-4">
      <div class="col-md-4 col-lg-3" *ngFor="let product of products">
        <div class="card h-100">
          <img [src]="product.imageUrl || 'https://via.placeholder.com/400x200?text=Produit'"
               class="card-img-top" [alt]="product.name">
          <div class="card-body d-flex flex-column">
            <span class="badge bg-secondary mb-2" style="width:fit-content">{{ product.categoryName }}</span>
            <h6 class="card-title">{{ product.name }}</h6>
            <p class="text-primary fw-bold fs-5 mb-1">{{ product.price | number:'1.2-2' }} MAD</p>
            <span class="badge mb-3"
                  [ngClass]="product.stockQuantity > 0 ? 'bg-success' : 'bg-danger'">
              {{ product.stockQuantity > 0 ? 'En stock (' + product.stockQuantity + ')' : 'Rupture' }}
            </span>
            <div class="mt-auto d-flex gap-2">
              <a [routerLink]="['/products', product.id]" class="btn btn-outline-primary btn-sm flex-fill">
                <i class="bi bi-eye me-1"></i>Détails
              </a>
              <button class="btn btn-primary btn-sm flex-fill"
                      [disabled]="!product.stockQuantity || !authService.isLoggedIn"
                      (click)="addToCart(product)">
                <i class="bi bi-cart-plus me-1"></i>Ajouter
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div *ngIf="products.length === 0" class="text-center py-5 text-muted">
      <i class="bi bi-inbox display-1"></i>
      <p class="mt-3">Aucun produit trouvé.</p>
    </div>
  `
})
export class ProductListComponent implements OnInit {
  products: Product[] = [];
  categories: Category[] = [];
  searchKeyword = '';
  selectedCategoryId: number | null = null;
  message = '';

  constructor(
    private catalogService: CatalogService,
    private cartService: CartService,
    public authService: AuthService
  ) {}

  ngOnInit(): void {
    this.loadCategories();
    this.loadProducts();
  }

  loadCategories(): void {
    this.catalogService.getCategories().subscribe(cats => this.categories = cats);
  }

  loadProducts(): void {
    this.catalogService.getProducts().subscribe(products => this.products = products);
  }

  search(): void {
    this.selectedCategoryId = null;
    this.catalogService.getProducts(undefined, this.searchKeyword).subscribe(p => this.products = p);
  }

  filterByCategory(): void {
    this.searchKeyword = '';
    this.catalogService.getProducts(this.selectedCategoryId || undefined).subscribe(p => this.products = p);
  }

  resetFilters(): void {
    this.searchKeyword = '';
    this.selectedCategoryId = null;
    this.loadProducts();
  }

  addToCart(product: Product): void {
    if (!this.authService.currentUser) return;
    this.cartService.addToCart(this.authService.currentUser.id, product.id, 1).subscribe({
      next: () => this.message = `"${product.name}" ajouté au panier !`,
      error: (err) => this.message = err.error?.error || 'Erreur lors de l\'ajout'
    });
  }
}
