import { Component, inject, input, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { OrderService } from '../../../core/services/order.service';

@Component({
  selector: 'app-quote-detail',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './quote-detail.html',
  styleUrl: './quote-detail.scss'
})
export class QuoteDetailComponent {
  private orderService = inject(OrderService);
  
  id = input<string>();

  quote = computed(() => {
    const quoteId = this.id();
    return quoteId ? this.orderService.getOrderById(quoteId) : null;
  });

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

  hasAdminNotes(item: any): boolean {
    return !!item.adminNotes;
  }
}
