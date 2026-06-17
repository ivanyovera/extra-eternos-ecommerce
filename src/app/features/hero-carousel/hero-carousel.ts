import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

interface CarouselSlide {
  image: string;
  title: string;
  subtitle: string;
  buttonText: string;
  action: 'services' | 'catalog';
}

@Component({
  selector: 'app-hero-carousel',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './hero-carousel.html',
  styleUrls: ['./hero-carousel.scss']
})
export class HeroCarouselComponent {
  @Input() slides: CarouselSlide[] = [
    {
      image: 'https://images.unsplash.com/photo-1520004434532-668416a08753?auto=format&fit=crop&q=80&w=1920',
      title: 'Costura Profesional a tu Medida',
      subtitle: 'Transformamos tus prendas favoritas para que te queden perfectas.',
      buttonText: 'Nuestros Servicios',
      action: 'services'
    },
    {
      image: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&q=80&w=1920',
      title: 'Conoce Nuestros Productos',
      subtitle: 'Desde ajustes básicos hasta creaciones exclusivas desde cero.',
      buttonText: 'Ver Catálogo',
      action: 'catalog'
    }
  ];

  @Output() actionClick = new EventEmitter<'services' | 'catalog'>();

  currentIndex = 0;

  nextSlide() {
    this.currentIndex = (this.currentIndex + 1) % this.slides.length;
  }

  prevSlide() {
    this.currentIndex = (this.currentIndex - 1 + this.slides.length) % this.slides.length;
  }

  goToSlide(index: number) {
    this.currentIndex = index;
  }

  handleAction(action: 'services' | 'catalog') {
    this.actionClick.emit(action);
  }
}
