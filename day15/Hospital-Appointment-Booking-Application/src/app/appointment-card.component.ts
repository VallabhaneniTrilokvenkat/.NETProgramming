import { Component, EventEmitter, Input, Output } from '@angular/core';
import { NgClass } from '@angular/common';
import { Appointment } from './appointment.model';

@Component({ selector: 'app-appointment-card', imports: [NgClass], template: `
  <article class="appointment-card"><div class="d-flex justify-content-between align-items-start gap-3"><div><span class="appointment-id">APPT-{{ appointment.id.toString().padStart(4, '0') }}</span><h3 class="mt-2 mb-1">{{ appointment.patientName }}</h3><p class="text-muted mb-0">{{ appointment.age }} years · {{ appointment.gender }}</p></div><span class="badge rounded-pill" [ngClass]="appointment.status === 'Confirmed' ? 'text-bg-success' : 'text-bg-danger'">{{ appointment.status }}</span></div>
    <div class="appointment-details"><span>🩺 {{ appointment.department }} · {{ appointment.doctor }}</span><span>📅 {{ appointment.date }} at {{ appointment.time }}</span></div>
    <p class="reason-text">{{ appointment.reason }}</p>
    <button class="btn btn-sm btn-outline-danger" [disabled]="appointment.status === 'Cancelled'" (click)="cancel.emit(appointment.id)">Cancel appointment</button>
  </article>
` })
export class AppointmentCardComponent { @Input({ required: true }) appointment!: Appointment; @Output() cancel = new EventEmitter<number>(); }
