import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';

export interface Product {
  id: number;
  name: string;
  price?: number;
  image: string;
  category: string;
  description: string;
}

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './product-card.html',
  styleUrls: ['./product-card.scss']
})
export class ProductCardComponent {
  @Input() product: Product = {
    id: 1,
    name: 'Servicio de Costura',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=800',
    category: 'Servicios',
    description: 'Descripción del servicio de costura.'
  };

  constructor(private router: Router) {}

  goToQuote(event: Event) {
    event.stopPropagation();
    this.router.navigate(['/cotizar'], { 
      queryParams: { servicio: this.product.name } 
    });
  }
}
