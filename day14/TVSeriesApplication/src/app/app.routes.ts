import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: 'home', loadComponent: () => import('./pages/home/home').then(m => m.HomeComponent) },
  { path: 'shows', loadComponent: () => import('./pages/shows/shows').then(m => m.ShowsComponent) },
  { path: 'shows/:id/episodes', loadComponent: () => import('./pages/episodes/episodes').then(m => m.EpisodesComponent) },
  { path: 'shows/:id', loadComponent: () => import('./pages/show-details/show-details').then(m => m.ShowDetailsComponent) },
  { path: '', pathMatch: 'full', redirectTo: 'home' },
  { path: '**', redirectTo: 'home' }
];
