import { Component, OnInit } from '@angular/core';
import { OrderService, Order } from '../../core/services/order.service';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-orders',
  template: `
    <div class="page-header">
      <h2><i class="bi bi-receipt me-2"></i>Mes Commandes</h2>
    </div>

    <div *ngFor="let order of orders" class="card order-card mb-3">
      <div class="card-header d-flex justify-content-between align-items-center bg-white">
        <div>
          <strong>Commande #{{ order.id }}</strong>
          <span class="badge bg-primary ms-2">{{ order.status }}</span>
        </div>
        <div class="text-muted">
          <i class="bi bi-calendar me-1"></i>{{ order.orderDate | date:'dd/MM/yyyy HH:mm' }}
        </div>
      </div>
      <div class="card-body">
        <div class="table-responsive" *ngIf="expandedOrderId === order.id">
          <table class="table table-sm mb-0">
            <thead>
              <tr>
                <th>Produit</th>
                <th>Quantité</th>
                <th>Prix unitaire</th>
                <th>Sous-total</th>
              </tr>
            </thead>
            <tbody>
              <tr *ngFor="let item of order.items">
                <td>
                  <div class="d-flex align-items-center">
                    <img [src]="item.productImageUrl || 'https://via.placeholder.com/40'"
                         class="rounded me-2" width="40" height="40" style="object-fit:cover">
                    {{ item.productName }}
                  </div>
                </td>
                <td>{{ item.quantity }}</td>
                <td>{{ item.unitPrice | number:'1.2-2' }} MAD</td>
                <td>{{ item.subtotal | number:'1.2-2' }} MAD</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div class="d-flex justify-content-between align-items-center mt-2">
          <button class="btn btn-sm btn-outline-primary" (click)="toggleDetails(order.id)">
            <i class="bi" [ngClass]="expandedOrderId === order.id ? 'bi-chevron-up' : 'bi-chevron-down'"></i>
            {{ expandedOrderId === order.id ? 'Masquer' : 'Voir détails' }}
          </button>
          <span class="fw-bold fs-5 text-primary">
            Total : {{ order.totalAmount | number:'1.2-2' }} MAD
          </span>
        </div>
      </div>
    </div>

    <div *ngIf="orders.length === 0" class="text-center py-5 text-muted">
      <i class="bi bi-receipt-cutoff display-1"></i>
      <p class="mt-3 fs-5">Aucune commande pour le moment.</p>
      <a routerLink="/catalog" class="btn btn-primary">
        <i class="bi bi-grid me-2"></i>Parcourir le catalogue
      </a>
    </div>
  `
})
export class OrdersComponent implements OnInit {
  orders: Order[] = [];
  expandedOrderId: number | null = null;

  constructor(private orderService: OrderService, private authService: AuthService) {}

  ngOnInit(): void {
    if (this.authService.currentUser) {
      this.orderService.getOrdersByUser(this.authService.currentUser.id)
        .subscribe(orders => this.orders = orders);
    }
  }

  toggleDetails(orderId: number): void {
    this.expandedOrderId = this.expandedOrderId === orderId ? null : orderId;
  }
}
