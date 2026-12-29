import { Routes } from '@angular/router';
import { ApplicationDetailPage, ApplicationsPage, ApplyPage, HomePage } from './pages';

export const routes: Routes = [
  { path: 'home', component: HomePage },
  { path: 'apply', component: ApplyPage },
  { path: 'applications', component: ApplicationsPage },
  { path: 'applications/:id', component: ApplicationDetailPage },
  { path: '', pathMatch: 'full', redirectTo: 'home' },
  { path: '**', redirectTo: 'home' }
];
