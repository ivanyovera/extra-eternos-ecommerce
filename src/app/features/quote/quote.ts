import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { CartService } from '../../core/services/cart.service';
import { AuthService } from '../../core/services/auth.service';
import { OrderService } from '../../core/services/order.service';

@Component({
  selector: 'app-quote',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './quote.html',
  styleUrls: ['./quote.scss']
})
export class QuoteComponent implements OnInit {
  private fb = inject(FormBuilder);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  public cartService = inject(CartService);
  private authService = inject(AuthService);
  private orderService = inject(OrderService);

  quoteForm: FormGroup;
  submitted = false;
  success = false;

  constructor() {
    this.quoteForm = this.fb.group({
      nombre: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      telefono: ['', Validators.required],
      comentarios: ['', [Validators.minLength(5)]]
    });
  }

  ngOnInit() {
    // Si ya está logueado, podemos precargar datos
    if (this.authService.isClient()) {
      this.quoteForm.patchValue({
        nombre: 'Usuario Demo',
        email: 'cliente@ejemplo.com',
        telefono: '+56 9 1234 5678'
      });
    }

    this.route.queryParams.subscribe(params => {
      if (params['servicio']) {
        // Lógica anterior si aplica
      }
    });
  }

  removeItem(cartItemId: string) {
    this.cartService.removeItem(cartItemId);
  }

  updateQuantity(cartItemId: string, quantity: number) {
    this.cartService.updateQuantity(cartItemId, quantity);
  }

  editItem(item: any) {
    const route = item.type === 'product' ? '/producto' : '/servicio';
    this.router.navigate([route, item.id], { 
      queryParams: { 
        edit: item.cartItemId,
        ...(item.type === 'service' ? { servicio: item.name } : {})
      } 
    });
  }

  onSubmit() {
    this.submitted = true;

    // Si no está logueado, redirigir a login
    if (this.authService.isGuest()) {
      this.router.navigate(['/login'], { 
        queryParams: { returnUrl: this.router.url } 
      });
      return;
    }

    if (this.quoteForm.valid && this.cartService.items().length > 0) {
      const formValue = this.quoteForm.value;
      
      this.orderService.createOrder({
        customer: formValue.nombre,
        email: formValue.email,
        date: new Date().toISOString(),
        total: this.cartService.totalAmount(),
        status: 'pending',
        items: [...this.cartService.items()],
        comentariosAdicionales: formValue.comentarios
      });

      this.success = true;
      this.cartService.clearCart();
      this.quoteForm.reset();
      this.submitted = false;
    }
  }
}
