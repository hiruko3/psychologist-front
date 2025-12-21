import {Routes} from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/home/home').then(m => m.Home)
  },
  {
    path: 'mentions-legales',
    loadComponent: () => import('./pages/legal-notice/legal-notice').then(m => m.LegalNotice)
  },
  {
    path: '**',
    pathMatch: 'full',
    redirectTo: ''
  }
];
