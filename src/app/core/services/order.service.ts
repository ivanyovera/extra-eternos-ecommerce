import { Injectable, signal, computed } from '@angular/core';

export interface OrderItem {
  name: string;
  quantity: number;
  price: number;
  description?: string;
  adminNotes?: string;
}

export interface Order {
  id: string;
  customer: string;
  email: string;
  date: string;
  total: number;
  cost?: number;
  status: 'pending' | 'sent' | 'shipped' | 'delivered' | 'cancelled';
  items: OrderItem[];
}

@Injectable({
  providedIn: 'root'
})
export class OrderService {
  private _orders = signal<Order[]>([
    { 
      id: '101', 
      customer: 'Juan Pérez', 
      email: 'juan@example.com',
      date: '2026-06-01', 
      total: 150.50, 
      cost: 110.00,
      status: 'pending',
      items: [
        { 
          name: 'Arreglo Eterno Pro', 
          quantity: 1, 
          price: 100.50,
          description: 'Solicita flores rojas y blancas con una cinta dorada personalizada que diga "Feliz Aniversario".'
        },
        { 
          name: 'Caja de Rosas', 
          quantity: 2, 
          price: 25.00,
          description: 'Rosas de tallo largo, frescas, en caja negra mate.'
        }
      ]
    },
    { 
      id: '102', 
      customer: 'María García', 
      email: 'maria@example.com',
      date: '2026-05-30', 
      total: 85.00, 
      status: 'shipped',
      items: [
        { 
          name: 'Ramo de Girasoles', 
          quantity: 1, 
          price: 85.00,
          description: 'Girasoles grandes con follaje verde intenso, envuelto en papel craft.'
        }
      ]
    },
    { 
      id: '103', 
      customer: 'Carlos López', 
      email: 'carlos@example.com',
      date: '2026-05-28', 
      total: 210.00, 
      status: 'delivered',
      items: [
        { 
          name: 'Pack Premium Boda', 
          quantity: 1, 
          price: 210.00,
          description: 'Incluye centros de mesa, ramo de novia y decoración para el auto. Estilo rústico elegante.'
        }
      ]
    },
    { 
      id: '104', 
      customer: 'Ana Martínez', 
      email: 'ana@example.com',
      date: '2026-06-02', 
      total: 45.99, 
      status: 'pending',
      items: [
        { 
          name: 'Florero Minimalista', 
          quantity: 1, 
          price: 45.99,
          description: 'Florero de cerámica blanca con diseño geométrico. Incluye una sola orquídea.'
        }
      ]
    },
  ]);

  orders = computed(() => this._orders());

  getOrderById(id: string) {
    return this._orders().find(o => o.id === id);
  }

  updateOrder(updatedOrder: Order) {
    this._orders.update(orders => 
      orders.map(o => o.id === updatedOrder.id ? updatedOrder : o)
    );
  }

  updateStatus(orderId: string, newStatus: Order['status']) {
    this._orders.update(orders => 
      orders.map(o => o.id === orderId ? { ...o, status: newStatus } : o)
    );
  }
}
