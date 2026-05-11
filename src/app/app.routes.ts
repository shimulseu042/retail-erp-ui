import { Routes } from '@angular/router';
import { DashboardComponent } from './features/dashboard/dashboard.component';
import { ProductsComponent } from './features/products/products.component';
import { SalesComponent } from './features/sales/sales.component';
import { SyncComponent } from './features/sync/sync.component';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'dashboard',
    pathMatch: 'full'
  },
  {
    path: 'dashboard',
    component: DashboardComponent
  },
  {
    path: 'products',
    component: ProductsComponent
  },
  {
    path: 'sales',
    component: SalesComponent
  },
  {
    path: 'sync',
    component: SyncComponent
  },
  {
    path: '**',
    redirectTo: 'dashboard'
  }
];