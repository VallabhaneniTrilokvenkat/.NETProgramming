import { Component, ViewChild } from '@angular/core';
import { Appointment } from './appointment.model';
import { AppointmentFormComponent } from './appointment-form.component';
import { AppointmentListComponent } from './appointment-list.component';
import { AppointmentSummaryComponent } from './appointment-summary.component';

@Component({ selector: 'app-appointments', imports: [AppointmentFormComponent, AppointmentListComponent, AppointmentSummaryComponent], template: `
  <main class="container py-4"><div class="page-intro"><div><span class="eyebrow">CAREPOINT · PATIENT SERVICES</span><h1>Appointments</h1><p>Book a visit or manage your scheduled appointments.</p></div><div class="parent-actions"><button class="btn btn-sm btn-outline-primary" (click)="form.resetAppointmentForm()">Clear form</button><button class="btn btn-sm btn-outline-primary" (click)="form.focusPatientName()">Focus name</button></div></div>
    <app-appointment-summary [appointments]="appointments" />
    <div class="row g-4 mt-1"><div class="col-lg-7"><app-appointment-form #form (appointmentBooked)="addAppointment($event)" /></div><div class="col-lg-5"><app-appointment-list [appointments]="appointments" (cancel)="cancelAppointment($event)" /></div></div>
  </main>
` })
export class AppointmentsComponent {
  @ViewChild('form') form!: AppointmentFormComponent;
  appointments: Appointment[] = [];
  private nextId = 1;
  addAppointment(appointment: Omit<Appointment, 'id' | 'status'>) { this.appointments = [{ ...appointment, id: this.nextId++, status: 'Confirmed' }, ...this.appointments]; }
  cancelAppointment(id: number) { this.appointments = this.appointments.map(item => item.id === id ? { ...item, status: 'Cancelled' } : item); }
}
