import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Appointment } from './appointment.model';
import { AppointmentCardComponent } from './appointment-card.component';

@Component({ selector: 'app-appointment-list', imports: [CommonModule, FormsModule, AppointmentCardComponent], template: `
  <section class="panel-card"><div class="section-heading"><div><span class="eyebrow">YOUR UPCOMING CARE</span><h2>Appointments</h2></div><span class="count-pill">{{ filteredAppointments.length }} shown</span></div>
    <div class="row g-2 my-3"><div class="col-md-7"><input class="form-control" [(ngModel)]="searchText" placeholder="Search by patient name" aria-label="Search by patient name"></div><div class="col-md-5"><select class="form-select" [(ngModel)]="selectedDepartment" aria-label="Filter by department"><option value="All">All departments</option><option *ngFor="let department of departments" [value]="department">{{ department }}</option></select></div></div>
    @for (appointment of filteredAppointments; track appointment.id) { <app-appointment-card [appointment]="appointment" (cancel)="cancel.emit($event)" /> } @empty { <div class="empty-state"><span>📋</span><h3>No Appointments Found</h3><p>Try a different search or book a new appointment.</p></div> }
  </section>
` })
export class AppointmentListComponent {
  @Input() appointments: Appointment[] = [];
  @Output() cancel = new EventEmitter<number>();
  searchText = '';
  selectedDepartment = 'All';
  get departments() { return [...new Set(this.appointments.map(item => item.department))]; }
  get filteredAppointments() { const search = this.searchText.toLowerCase().trim(); return this.appointments.filter(item => item.patientName.toLowerCase().includes(search) && (this.selectedDepartment === 'All' || item.department === this.selectedDepartment)); }
}
