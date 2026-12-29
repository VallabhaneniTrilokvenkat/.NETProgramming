import { Routes } from '@angular/router';
import { HomeComponent } from './home.component';
import { AppointmentsComponent } from './appointments.component';

export const routes: Routes = [
  { path: 'home', component: HomeComponent },
  { path: 'appointments', component: AppointmentsComponent },
  { path: '', pathMatch: 'full', redirectTo: 'home' },
  { path: '**', redirectTo: 'home' },
];
