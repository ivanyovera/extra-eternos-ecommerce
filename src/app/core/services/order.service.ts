import { Injectable, signal, computed } from '@angular/core';

export interface OrderItem {
  name: string;
  quantity: number;
  price?: number;
  type?: 'service' | 'product';
  category?: string;
  selectedSize?: string;
  selectedColor?: string;
  description?: string;
  adminNotes?: string;
  customDetails?: any;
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
  comentariosAdicionales?: string;
}

@Injectable({
  providedIn: 'root'
})
export class OrderService {
  private _orders = signal<Order[]>([
    { 
      id: 'COT-101', 
      customer: 'Juan Pérez', 
      email: 'juan@example.com',
      date: '2026-06-01T10:30:00Z', 
      total: 150500, 
      status: 'pending',
      items: [
        { 
          name: 'Camiseta de Algodón Premium', 
          type: 'product',
          category: 'Ropa',
          quantity: 2, 
          price: 25000,
          selectedSize: 'L',
          selectedColor: 'Negro',
          description: 'Camiseta básica 100% algodón de alta calidad.'
        },
        { 
          name: 'Bordado Computarizado', 
          type: 'service',
          category: 'Servicios',
          quantity: 1, 
          description: 'Prenda: Chaqueta. Detalle: Logotipo de empresa en espalda.',
          customDetails: { tipoPrenda: 'Chaqueta/Saco', descripcion: 'Logotipo de empresa en espalda' }
        }
      ],
      comentariosAdicionales: 'Por favor contactar por la tarde.'
    },
    { 
      id: 'COT-102', 
      customer: 'Juan Pérez', 
      email: 'juan@example.com',
      date: '2026-05-30T15:45:00Z', 
      total: 45900, 
      status: 'sent',
      items: [
        { 
          name: 'Jeans Corte Clásico', 
          type: 'product',
          category: 'Ropa',
          quantity: 1, 
          price: 45900,
          selectedSize: 'M',
          selectedColor: 'Azul',
          description: 'Pantalones de mezclilla resistentes.',
          adminNotes: 'Tenemos el stock listo para despacho inmediato.'
        }
      ]
    },
    { 
      id: 'COT-204', 
      customer: 'Juan Pérez', 
      email: 'juan@example.com',
      date: '2026-06-15T09:00:00Z', 
      total: 125000, 
      status: 'sent',
      items: [
        { 
          name: 'Confección a Medida', 
          type: 'service',
          category: 'Creación',
          quantity: 1, 
          price: 85000,
          description: 'Vestido de gala según diseño adjunto.',
          adminNotes: 'El precio incluye la tela base. Si deseas seda natural, el costo subirá 20.000 CLP.',
          customDetails: { tipoPrenda: 'Vestido', descripcion: 'Vestido de gala según diseño' }
        },
        { 
          name: 'Ajuste y Entalle', 
          type: 'service',
          category: 'Arreglos',
          quantity: 2, 
          price: 20000,
          description: 'Ajustar cintura de dos pantalones denim.',
          adminNotes: 'Podemos tenerlos listos en 48 horas una vez recibamos las prendas.'
        }
      ],
      comentariosAdicionales: 'Necesito que el vestido esté listo para el 30 de junio.'
    },
    { 
      id: 'COT-305', 
      customer: 'Juan Pérez', 
      email: 'juan@example.com',
      date: '2026-06-16T14:20:00Z', 
      total: 35000, 
      status: 'shipped',
      items: [
        { 
          name: 'Sudadera con Capucha', 
          type: 'product',
          category: 'Ropa',
          quantity: 1, 
          price: 35000,
          selectedSize: 'XL',
          selectedColor: 'Gris',
          adminNotes: 'Tu pedido ya salió de bodega.'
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

  createOrder(order: Omit<Order, 'id'>) {
    const newOrder: Order = {
      ...order,
      id: `COT-${Math.floor(1000 + Math.random() * 9000)}`
    };
    this._orders.update(orders => [newOrder, ...orders]);
    return newOrder;
  }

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
