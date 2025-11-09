import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: '/locations', pathMatch: 'full' },
  { path: 'locations', loadComponent: () => import('./components/locations/locations.component').then(m => m.LocationsComponent) },
  { path: 'fuels', loadComponent: () => import('./components/fuels/fuels.component').then(m => m.FuelsComponent) },
  { path: 'prices', loadComponent: () => import('./components/price-records/price-records.component').then(m => m.PriceRecordsComponent) }
];
