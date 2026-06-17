import { Component, inject, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { OrderService } from '../../../core/services/order.service';

@Component({
  selector: 'app-my-quotes',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './my-quotes.html',
  styleUrl: './my-quotes.scss'
})
export class MyQuotesComponent {
  orderService = inject(OrderService);
  
  // Simulate a logged-in client email
  clientEmail = 'juan@example.com';

  myQuotes = computed(() => 
    this.orderService.orders().filter(order => order.email === this.clientEmail)
  );

  getStatusLabel(status: string): string {
    const labels: Record<string, string> = {
      'pending': 'Solicitud Enviada',
      'sent': 'Propuesta Recibida',
      'shipped': 'En Proceso',
      'delivered': 'Entregado',
      'cancelled': 'Cancelado'
    };
    return labels[status] || status;
  }
}
