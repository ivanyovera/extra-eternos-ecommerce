import { Routes } from '@angular/router';
import { clientGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./features/home/home').then(m => m.Home)
  },
  {
    path: 'cotizar',
    loadComponent: () => import('./features/quote/quote').then(m => m.QuoteComponent)
  },
  {
    path: 'login',
    loadComponent: () => import('./features/login/login').then(m => m.LoginComponent)
  },
  {
    path: 'register',
    loadComponent: () => import('./features/register/register').then(m => m.RegisterComponent)
  },
  {
    path: 'producto/:id',
    loadComponent: () => import('./features/product-detail/product-detail').then(m => m.ProductDetailComponent)
  },
  {
    path: 'servicio/:id',
    loadComponent: () => import('./features/service-detail/service-detail').then(m => m.ServiceDetailComponent)
  },
  {
    path: 'mis-cotizaciones',
    canActivate: [clientGuard],
    loadComponent: () => import('./features/client/my-quotes/my-quotes').then(m => m.MyQuotesComponent)
  },
  {
    path: 'mis-cotizaciones/:id',
    canActivate: [clientGuard],
    loadComponent: () => import('./features/client/quote-detail/quote-detail').then(m => m.QuoteDetailComponent)
  }
];
