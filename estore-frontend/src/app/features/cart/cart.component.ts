import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CartService, Cart } from '../../core/services/cart.service';
import { OrderService } from '../../core/services/order.service';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-cart',
  template: `
    <div class="page-header">
      <h2><i class="bi bi-cart3 me-2"></i>Mon Panier</h2>
    </div>

    <div *ngIf="message" class="alert"
         [ngClass]="messageType === 'success' ? 'alert-success' : 'alert-danger'">
      {{ message }}
    </div>

    <div *ngIf="cart && cart.items.length > 0">
      <div class="table-responsive">
        <table class="table align-middle">
          <thead>
            <tr>
              <th>Produit</th>
              <th>Prix unitaire</th>
              <th>Quantité</th>
              <th>Sous-total</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let item of cart.items">
              <td>
                <div class="d-flex align-items-center">
                  <img [src]="item.productImageUrl || 'https://via.placeholder.com/60'"
                       class="rounded me-3" width="60" height="60" style="object-fit:cover">
                  <div>
                    <strong>{{ item.productName }}</strong>
                  </div>
                </div>
              </td>
              <td>{{ item.unitPrice | number:'1.2-2' }} MAD</td>
              <td>
                <div class="input-group" style="width:120px">
                  <button class="btn btn-outline-secondary btn-sm" (click)="updateQty(item.id, item.quantity - 1)"
                          [disabled]="item.quantity <= 1">-</button>
                  <input type="number" class="form-control form-control-sm text-center"
                         [value]="item.quantity" (change)="updateQty(item.id, $any($event.target).value)" min="1">
                  <button class="btn btn-outline-secondary btn-sm" (click)="updateQty(item.id, item.quantity + 1)">+</button>
                </div>
              </td>
              <td class="fw-bold">{{ item.subtotal | number:'1.2-2' }} MAD</td>
              <td>
                <button class="btn btn-outline-danger btn-sm" (click)="removeItem(item.id)">
                  <i class="bi bi-trash"></i>
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Résumé -->
      <div class="row justify-content-end">
        <div class="col-md-4">
          <div class="cart-summary">
            <h5 class="mb-3">Résumé</h5>
            <div class="d-flex justify-content-between mb-2">
              <span>Articles ({{ cart.items.length }})</span>
              <span>{{ cart.totalAmount | number:'1.2-2' }} MAD</span>
            </div>
            <hr>
            <div class="d-flex justify-content-between fw-bold fs-5">
              <span>Total</span>
              <span class="text-primary">{{ cart.totalAmount | number:'1.2-2' }} MAD</span>
            </div>
            <button class="btn btn-success w-100 mt-3 btn-lg" (click)="checkout()" [disabled]="ordering">
              <span *ngIf="ordering" class="spinner-border spinner-border-sm me-2"></span>
              <i class="bi bi-check-circle me-2" *ngIf="!ordering"></i>Valider la commande
            </button>
          </div>
        </div>
      </div>
    </div>

    <div *ngIf="cart && cart.items.length === 0" class="text-center py-5 text-muted">
      <i class="bi bi-cart-x display-1"></i>
      <p class="mt-3 fs-5">Votre panier est vide.</p>
      <a routerLink="/catalog" class="btn btn-primary">
        <i class="bi bi-grid me-2"></i>Parcourir le catalogue
      </a>
    </div>
  `
})
export class CartComponent implements OnInit {
  cart: Cart | null = null;
  message = '';
  messageType = 'success';
  ordering = false;

  constructor(
    private cartService: CartService,
    private orderService: OrderService,
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadCart();
  }

  loadCart(): void {
    if (!this.authService.currentUser) return;
    this.cartService.getCart(this.authService.currentUser.id).subscribe(c => this.cart = c);
  }

  updateQty(itemId: number, qty: number): void {
    if (qty < 1) return;
    this.cartService.updateCartItem(itemId, qty).subscribe({
      next: (c) => this.cart = c,
      error: (err) => {
        this.message = err.error?.error || 'Erreur de mise à jour';
        this.messageType = 'danger';
      }
    });
  }

  removeItem(itemId: number): void {
    this.cartService.removeCartItem(itemId).subscribe(c => this.cart = c);
  }

  checkout(): void {
    if (!this.authService.currentUser) return;
    this.ordering = true;
    this.orderService.createOrder(this.authService.currentUser.id).subscribe({
      next: () => {
        this.ordering = false;
        this.message = 'Commande validée avec succès !';
        this.messageType = 'success';
        this.loadCart();
        setTimeout(() => this.router.navigate(['/orders']), 2000);
      },
      error: (err) => {
        this.ordering = false;
        this.message = err.error?.error || 'Erreur lors de la validation';
        this.messageType = 'danger';
      }
    });
  }
}
