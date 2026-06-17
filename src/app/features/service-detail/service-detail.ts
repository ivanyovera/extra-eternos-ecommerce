import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { CartService } from '../../core/services/cart.service';

@Component({
  selector: 'app-service-detail',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './service-detail.html',
  styleUrls: ['./service-detail.scss']
})
export class ServiceDetailComponent implements OnInit {
  private fb = inject(FormBuilder);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private cartService = inject(CartService);

  serviceForm: FormGroup;
  service = signal<any>(null);
  editCartItemId = signal<string | null>(null);

  constructor() {
    this.serviceForm = this.fb.group({
      tipoPrenda: ['', Validators.required],
      cantidad: [1, [Validators.required, Validators.min(1)]],
      descripcion: ['', [Validators.required, Validators.minLength(10)]],
      instrucciones: ['']
    });
  }

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    const name = this.route.snapshot.queryParamMap.get('servicio');
    const editId = this.route.snapshot.queryParamMap.get('edit');
    
    if (editId) {
      this.editCartItemId.set(editId);
      const existingItem = this.cartService.getItemByCartId(editId);
      if (existingItem && existingItem.customDetails) {
        this.serviceForm.patchValue(existingItem.customDetails);
      }
    }

    // Mock del servicio seleccionado
    this.service.set({
      id: id,
      type: 'service',
      name: name || 'Servicio Personalizado',
      category: 'Servicios',
      image: 'https://images.unsplash.com/photo-1520004434532-668416a08753?auto=format&fit=crop&q=80&w=800'
    });
  }

  addToCart() {
    if (this.serviceForm.valid) {
      const formValue = this.serviceForm.value;
      const itemData = {
        ...this.service(),
        quantity: formValue.cantidad,
        description: `Prenda: ${formValue.tipoPrenda}. Detalle: ${formValue.descripcion}`,
        customDetails: formValue
      };
      
      if (this.editCartItemId()) {
        this.cartService.updateItem(this.editCartItemId()!, itemData);
      } else {
        this.cartService.addItem(itemData);
      }
      
      this.router.navigate(['/cotizar']);
    }
  }
}
