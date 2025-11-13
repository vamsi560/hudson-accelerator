import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./features/home/home.component').then((m) => m.HomeComponent),
  },
  {
    path: 'medispa',
    loadComponent: () =>
      import('./features/medispa/medispa-dashboard.component').then((m) => m.MedispaDashboardComponent),
  },
  {
    path: 'medispa/quote-flow',
    loadComponent: () =>
      import('./features/medispa/medispa-quote-flow.component').then((m) => m.MedispaQuoteFlowComponent),
  },
  {
    path: 'medispa/customer-information',
    loadComponent: () =>
      import('./features/medispa/medispa-customer-information.component').then(
        (m) => m.MediSpaCustomerInformationComponent
      ),
  },
];