import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./components/car-list/car-list').then(
        (m) => m.CarList
      ),
  },
  { path: 'cars/:id', loadComponent: () =>
      import('./components/car-details/car-details').then(
        m => m.CarDetails
      )
  },
];
