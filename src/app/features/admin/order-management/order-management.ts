import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { OrderService, Order } from '../../../core/services/order.service';

@Component({
  selector: 'app-order-management',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './order-management.html',
  styleUrl: './order-management.scss'
})
export class OrderManagement {
  private orderService = inject(OrderService);
  
  orders = this.orderService.orders;

  updateStatus(orderId: string, newStatus: Order['status']) {
    this.orderService.updateStatus(orderId, newStatus);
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
