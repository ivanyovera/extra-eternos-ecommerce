import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { CartService } from '../../core/services/cart.service';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './product-detail.html',
  styleUrls: ['./product-detail.scss']
})
export class ProductDetailComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private cartService = inject(CartService);

  product = signal<any>(null);
  selectedSize = signal<string>('M');
  selectedColor = signal<string>('Negro');
  quantity = signal<number>(1);
  editCartItemId = signal<string | null>(null);
  
  sizes = ['S', 'M', 'L', 'XL'];
  colors = ['Negro', 'Blanco', 'Gris', 'Azul'];

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    const initialSize = this.route.snapshot.queryParamMap.get('size');
    const initialColor = this.route.snapshot.queryParamMap.get('color');
    const editId = this.route.snapshot.queryParamMap.get('edit');
    
    if (initialSize) this.selectedSize.set(initialSize);
    if (initialColor) this.selectedColor.set(initialColor);

    if (editId) {
      this.editCartItemId.set(editId);
      const existingItem = this.cartService.getItemByCartId(editId);
      if (existingItem) {
        this.selectedSize.set(existingItem.selectedSize || 'M');
        this.selectedColor.set(existingItem.selectedColor || 'Negro');
        this.quantity.set(existingItem.quantity);
      }
    }

    // En una app real esto vendría de un servicio. Aquí simulamos la búsqueda.
    this.product.set({
      id: id,
      type: 'product',
      name: 'Producto Textil Premium',
      price: 35.00,
      description: 'Nuestra prenda está confeccionada con los más altos estándares de calidad, utilizando fibras naturales que garantizan durabilidad y confort excepcional.',
      category: 'Ropa',
      image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&q=80&w=800'
    });
  }

  selectSize(size: string) {
    this.selectedSize.set(size);
  }

  selectColor(color: string) {
    this.selectedColor.set(color);
  }

  updateQuantity(val: number) {
    const newQty = this.quantity() + val;
    if (newQty >= 1) this.quantity.set(newQty);
  }

  addToCart() {
    const itemData = {
      ...this.product(),
      selectedSize: this.selectedSize(),
      selectedColor: this.selectedColor(),
      quantity: this.quantity()
    };

    if (this.editCartItemId()) {
      this.cartService.updateItem(this.editCartItemId()!, itemData);
    } else {
      this.cartService.addItem(itemData);
    }
    
    this.router.navigate(['/cotizar']);
  }
}
