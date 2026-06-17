import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HeroCarouselComponent } from '../hero-carousel/hero-carousel';
import { ProductCardComponent, Product } from '../product-card/product-card';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, HeroCarouselComponent, ProductCardComponent],
  templateUrl: './home.html',
  styleUrl: './home.scss'
})
export class Home {
  productPages: Product[][] = [
    // Página 1: Servicios y Arreglos (Type: service)
    [
      {
        id: 1,
        type: 'service',
        name: 'Estampado Personalizado',
        image: 'https://images.unsplash.com/photo-1618354691792-d1d42acfd860?auto=format&fit=crop&q=80&w=800',
        category: 'Servicios',
        description: 'Transferencia de diseños exclusivos en vinilo o serigrafía para tus prendas.'
      },
      {
        id: 2,
        type: 'service',
        name: 'Bordado Computarizado',
        image: 'https://images.unsplash.com/photo-1605518216938-7c31b7b14ad0?auto=format&fit=crop&q=80&w=800',
        category: 'Servicios',
        description: 'Logotipos y detalles decorativos con precisión digital y alta resistencia.'
      },
      {
        id: 3,
        type: 'service',
        name: 'Ajuste y Entalle',
        image: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&q=80&w=800',
        category: 'Arreglos',
        description: 'Modificación de prendas para que se ajusten perfectamente a tu medida (agarrado).'
      },
      {
        id: 4,
        type: 'service',
        name: 'Reparación General',
        image: 'https://images.unsplash.com/photo-1517677208171-0bc6725a3e60?auto=format&fit=crop&q=80&w=800',
        category: 'Arreglos',
        description: 'Cambio de cierres, reparación de costuras y zurcido de roturas.'
      },
      {
        id: 5,
        type: 'service',
        name: 'Confección a Medida',
        image: 'https://images.unsplash.com/photo-1552330890-782539750ff1?auto=format&fit=crop&q=80&w=800',
        category: 'Creación',
        description: 'Creación de prendas desde cero siguiendo tus gustos y especificaciones.'
      },
      {
        id: 6,
        type: 'service',
        name: 'Dobladillos y Ruedos',
        image: 'https://images.unsplash.com/photo-1597354984706-fac992d9306f?auto=format&fit=crop&q=80&w=800',
        category: 'Arreglos',
        description: 'Ajuste de largo en pantalones, faldas y vestidos con acabados profesionales.'
      }
    ],
    // Página 2: Productos Prefabricados (Type: product)
    [
      {
        id: 7,
        type: 'product',
        name: 'Camiseta de Algodón Premium',
        price: 25.00,
        image: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&q=80&w=800',
        category: 'Ropa',
        description: 'Camiseta básica 100% algodón de alta calidad, disponible en varios colores.'
      },
      {
        id: 8,
        type: 'product',
        name: 'Jeans Corte Clásico',
        price: 45.90,
        image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&q=80&w=800',
        category: 'Ropa',
        description: 'Pantalones de mezclilla resistentes con acabados reforzados y diseño atemporal.'
      },
      {
        id: 9,
        type: 'product',
        name: 'Sudadera con Capucha',
        price: 35.00,
        image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&q=80&w=800',
        category: 'Ropa',
        description: 'Sudadera cómoda y abrigadora con interior cepillado, ideal para el día a día.'
      },
      {
        id: 10,
        type: 'product',
        name: 'Chaqueta Denim',
        price: 59.99,
        image: 'https://images.unsplash.com/photo-1527010159945-c417b3df23d3?auto=format&fit=crop&q=80&w=800',
        category: 'Ropa',
        description: 'Chaqueta de mezclilla clásica con botones metálicos y costuras decorativas.'
      },
      {
        id: 11,
        type: 'product',
        name: 'Pantalón Chino Casual',
        price: 39.50,
        image: 'https://images.unsplash.com/photo-1473966968600-fa804b86820b?auto=format&fit=crop&q=80&w=800',
        category: 'Ropa',
        description: 'Pantalón de gabardina ligero y versátil, perfecto para ocasiones semi-formales.'
      },
      {
        id: 12,
        type: 'product',
        name: 'Gorra Estilo Urbano',
        price: 15.00,
        image: 'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&q=80&w=800',
        category: 'Accesorios',
        description: 'Gorra ajustable de seis paneles con bordado exclusivo de la marca.'
      }
    ]
  ];

  currentPage = 0;

  nextPage() {
    this.currentPage = (this.currentPage + 1) % this.productPages.length;
  }

  prevPage() {
    this.currentPage = (this.currentPage - 1 + this.productPages.length) % this.productPages.length;
  }

  goToPage(index: number) {
    this.currentPage = index;
  }

  handleCarouselAction(action: 'services' | 'catalog') {
    this.currentPage = action === 'services' ? 0 : 1;
    setTimeout(() => {
      const element = document.getElementById('servicios');
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 100);
  }
}
