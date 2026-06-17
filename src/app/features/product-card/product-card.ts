import { Component, Input, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { CartService } from '../../core/services/cart.service';

export interface Product {
  id: number;
  type?: 'service' | 'product';
  name: string;
  price?: number;
  image: string;
  category: string;
  description: string;
}

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './product-card.html',
  styleUrls: ['./product-card.scss']
})
export class ProductCardComponent {
  @Input() product: Product = {
    id: 1,
    type: 'service',
    name: 'Servicio de Costura',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=800',
    category: 'Servicios',
    description: 'Descripción del servicio de costura.'
  };

  private cartService = inject(CartService);
  private router = inject(Router);
  
  showAddedMessage = signal(false);
  
  // Selecciones por defecto para la card
  defaultSize = 'M';
  defaultColor = 'Negro';

  addToCart(event: Event) {
    event.stopPropagation();
    const itemToAdd = {
      ...this.product,
      selectedSize: this.product.type === 'product' ? this.defaultSize : undefined,
      selectedColor: this.product.type === 'product' ? this.defaultColor : undefined,
      quantity: 1
    };
    this.cartService.addItem(itemToAdd);
    
    // Feedback visual
    this.showAddedMessage.set(true);
    setTimeout(() => this.showAddedMessage.set(false), 2000);
  }

  handleMainAction(event: Event) {
    event.stopPropagation();
    if (this.product.type === 'product') {
      this.router.navigate(['/producto', this.product.id], {
        queryParams: { size: this.defaultSize, color: this.defaultColor }
      });
    } else {
      this.router.navigate(['/servicio', this.product.id], { 
        queryParams: { servicio: this.product.name } 
      });
    }
  }
}
