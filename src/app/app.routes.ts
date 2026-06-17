import { Routes } from '@angular/router';
import { adminGuard, clientGuard } from './core/guards/auth.guard';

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
    path: 'producto/:id',
    loadComponent: () => import('./features/product-detail/product-detail').then(m => m.ProductDetailComponent)
  },
  {
    path: 'servicio/:id',
    loadComponent: () => import('./features/service-detail/service-detail').then(m => m.ServiceDetailComponent)
  },
  {
    path: 'admin/pedidos',
    canActivate: [adminGuard],
    loadComponent: () => import('./features/admin/order-management/order-management').then(m => m.OrderManagement)
  },
  {
    path: 'admin/pedidos/:id',
    canActivate: [adminGuard],
    loadComponent: () => import('./features/admin/order-detail/order-detail').then(m => m.OrderDetail)
  },
  {
    path: 'admin/oportunidades',
    canActivate: [adminGuard],
    loadComponent: () => import('./features/admin/b2b-opportunities/b2b-opportunities').then(m => m.B2BOpportunities)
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
