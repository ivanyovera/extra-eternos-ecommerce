import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, RouterModule } from '@angular/router';

@Component({
  selector: 'app-quote',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './quote.html',
  styleUrls: ['./quote.scss']
})
export class QuoteComponent implements OnInit {
  quoteForm: FormGroup;
  submitted = false;
  success = false;

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute
  ) {
    this.quoteForm = this.fb.group({
      tipoPrenda: ['', Validators.required],
      cantidad: [1, [Validators.required, Validators.min(1)]],
      tipoPersonalizacion: ['', Validators.required],
      descripcion: ['', [Validators.required, Validators.minLength(10)]],
      imagenReferencia: ['']
    });
  }

  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      if (params['servicio']) {
        this.quoteForm.patchValue({
          tipoPersonalizacion: params['servicio']
        });
      }
    });
  }

  onSubmit() {
    this.submitted = true;
    if (this.quoteForm.valid) {
      const formValue = this.quoteForm.value;
      
      // Estructura según lo solicitado
      const quoteRequest = {
        fechaSolicitud: new Date().toISOString(),
        detallesRequerimiento: {
          tipoPrenda: formValue.tipoPrenda,
          cantidad: formValue.cantidad,
          tipoPersonalizacion: formValue.tipoPersonalizacion,
          descripcion: formValue.descripcion,
          imagenReferencia: formValue.imagenReferencia || 'no-image.png'
        },
        estado: 'pendiente',
        respuestaAdmin: {
          precioPropuesto: null,
          fechaEstimadaEntrega: null,
          comentarios: null
        }
      };

      console.log('Cotización enviada:', quoteRequest);
      this.success = true;
      this.quoteForm.reset({
        cantidad: 1
      });
      this.submitted = false;
    }
  }
}
