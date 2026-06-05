import { Routes } from '@angular/router';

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
    path: 'admin/pedidos',
    loadComponent: () => import('./features/admin/order-management/order-management').then(m => m.OrderManagement)
  },
  {
    path: 'admin/pedidos/:id',
    loadComponent: () => import('./features/admin/order-detail/order-detail').then(m => m.OrderDetail)
  },
  {
    path: 'admin/oportunidades',
    loadComponent: () => import('./features/admin/b2b-opportunities/b2b-opportunities').then(m => m.B2BOpportunities)
  }
];
