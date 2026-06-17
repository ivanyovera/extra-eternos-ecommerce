import { Component, inject, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { OrderService, Order, OrderItem } from '../../../core/services/order.service';

@Component({
  selector: 'app-order-detail',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './order-detail.html',
  styleUrl: './order-detail.scss'
})
export class OrderDetail implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private orderService = inject(OrderService);

  order = signal<Order | null>(null);
  selectedItem = signal<OrderItem | null>(null);

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      const found = this.orderService.getOrderById(id);
      if (found) {
        this.order.set(JSON.parse(JSON.stringify(found))); // Deep copy for editing
      } else {
        this.router.navigate(['/admin/pedidos']);
      }
    }
  }

  updateItemPrice(item: any, newPrice: number) {
    item.price = newPrice;
    this.recalculateTotal();
  }

  recalculateTotal() {
    const o = this.order();
    if (o) {
      const newTotal = o.items.reduce((acc, item) => acc + (item.quantity * (item.price || 0)), 0);
      this.order.update(current => current ? { ...current, total: newTotal } : null);
    }
  }

  showDescription(item: OrderItem) {
    this.selectedItem.set(item);
  }

  closeDescription() {
    this.selectedItem.set(null);
  }

  sendQuote() {
    const updated = this.order();
    if (updated) {
      updated.status = 'sent';
      this.saveDetails();
    }
  }

  saveDetails() {
    const updated = this.order();
    if (updated) {
      this.orderService.updateOrder(updated);
      this.router.navigate(['/admin/pedidos']);
    }
  }

  getStatusLabel(status: Order['status']): string {
    switch (status) {
      case 'pending': return 'Por Revisar';
      case 'sent': return 'Cotización Enviada';
      case 'shipped': return 'En Proceso / Logística';
      case 'delivered': return 'Entregado';
      case 'cancelled': return 'Cancelado';
      default: return status;
    }
  }
}
