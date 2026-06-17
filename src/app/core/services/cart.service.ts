import { Injectable, signal, computed } from '@angular/core';

export interface CartItem {
  cartItemId: string; // Unique ID for the cart entry
  id: number | string; // Original product/service ID
  type: 'service' | 'product';
  name: string;
  image: string;
  category: string;
  description: string;
  quantity: number;
  price?: number;
  selectedSize?: string;
  selectedColor?: string;
  customDetails?: any; // Store form data for services
}

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private _items = signal<CartItem[]>([]);

  items = computed(() => this._items());
  
  count = computed(() => this._items().reduce((acc, item) => acc + item.quantity, 0));

  totalAmount = computed(() => this._items().reduce((acc, item) => {
    const price = item.price || 0;
    return acc + (price * item.quantity);
  }, 0));

  addItem(item: any) {
    this._items.update(prevItems => {
      // For products, we still want to merge if it's the exact same selection
      if (item.type === 'product') {
        const existingItem = prevItems.find(i => 
          i.id === item.id && 
          i.selectedSize === item.selectedSize && 
          i.selectedColor === item.selectedColor
        );
        
        if (existingItem) {
          return prevItems.map(i => 
            (i.cartItemId === existingItem.cartItemId)
              ? { ...i, quantity: i.quantity + (item.quantity || 1) } 
              : i
          );
        }
      }

      // For services, or new product selections, create a new entry with a unique cartItemId
      const newItem: CartItem = {
        ...item,
        cartItemId: Math.random().toString(36).substring(2, 9),
        quantity: item.quantity || 1
      };
      return [...prevItems, newItem];
    });
  }

  updateItem(cartItemId: string, updates: Partial<CartItem>) {
    this._items.update(prevItems => 
      prevItems.map(i => i.cartItemId === cartItemId ? { ...i, ...updates } : i)
    );
  }

  removeItem(cartItemId: string) {
    this._items.update(prevItems => prevItems.filter(i => i.cartItemId !== cartItemId));
  }

  updateQuantity(cartItemId: string, quantity: number) {
    if (quantity <= 0) {
      this.removeItem(cartItemId);
      return;
    }
    this._items.update(prevItems => 
      prevItems.map(i => i.cartItemId === cartItemId ? { ...i, quantity } : i)
    );
  }

  getItemByCartId(cartItemId: string) {
    return this._items().find(i => i.cartItemId === cartItemId);
  }

  clearCart() {
    this._items.set([]);
  }
}
