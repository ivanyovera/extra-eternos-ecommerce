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
  featuredProducts: any[] = [
    {
      id: 1,
      name: 'Estampado Personalizado',
      image: 'https://images.unsplash.com/photo-1618354691792-d1d42acfd860?auto=format&fit=crop&q=80&w=800',
      category: 'Servicios',
      description: 'Transferencia de diseños exclusivos en vinilo o serigrafía para tus prendas.'
    },
    {
      id: 2,
      name: 'Bordado Computarizado',
      image: 'https://images.unsplash.com/photo-1605518216938-7c31b7b14ad0?auto=format&fit=crop&q=80&w=800',
      category: 'Servicios',
      description: 'Logotipos y detalles decorativos con precisión digital y alta resistencia.'
    },
    {
      id: 3,
      name: 'Ajuste y Entalle',
      image: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&q=80&w=800',
      category: 'Arreglos',
      description: 'Modificación de prendas para que se ajusten perfectamente a tu medida (agarrado).'
    },
    {
      id: 4,
      name: 'Reparación General',
      image: 'https://images.unsplash.com/photo-1517677208171-0bc6725a3e60?auto=format&fit=crop&q=80&w=800',
      category: 'Arreglos',
      description: 'Cambio de cierres, reparación de costuras y zurcido de roturas.'
    },
    {
      id: 5,
      name: 'Confección a Medida',
      image: 'https://images.unsplash.com/photo-1552330890-782539750ff1?auto=format&fit=crop&q=80&w=800',
      category: 'Creación',
      description: 'Creación de prendas desde cero siguiendo tus gustos y especificaciones.'
    },
    {
      id: 6,
      name: 'Dobladillos y Ruedos',
      image: 'https://images.unsplash.com/photo-1597354984706-fac992d9306f?auto=format&fit=crop&q=80&w=800',
      category: 'Arreglos',
      description: 'Ajuste de largo en pantalones, faldas y vestidos con acabados profesionales.'
    }
  ];
}
