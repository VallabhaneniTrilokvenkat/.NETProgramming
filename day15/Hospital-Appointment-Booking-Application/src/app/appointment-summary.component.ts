import { Component, Input } from '@angular/core';
import { Appointment } from './appointment.model';
@Component({ selector: 'app-appointment-summary', template: `
  <section class="summary-grid"><div class="summary-card"><span>Total appointments</span><strong>{{ appointments.length }}</strong><small>All bookings</small></div><div class="summary-card confirmed"><span>Confirmed</span><strong>{{ confirmedCount }}</strong><small>Ready for your visit</small></div><div class="summary-card cancelled"><span>Cancelled</span><strong>{{ cancelledCount }}</strong><small>Cancelled bookings</small></div></section>
` })
export class AppointmentSummaryComponent { @Input() appointments: Appointment[] = []; get confirmedCount() { return this.appointments.filter(item => item.status === 'Confirmed').length; } get cancelledCount() { return this.appointments.filter(item => item.status === 'Cancelled').length; } }
