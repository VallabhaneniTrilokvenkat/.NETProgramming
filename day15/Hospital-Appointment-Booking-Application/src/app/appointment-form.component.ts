import { Component, ElementRef, EventEmitter, Output, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { Appointment } from './appointment.model';

@Component({
  selector: 'app-appointment-form', imports: [CommonModule, FormsModule],
  template: `
    <section class="panel-card"><div class="section-heading"><div><span class="eyebrow">LET'S GET YOU SEEN</span><h2>Book an appointment</h2></div><span class="step-mark">✚</span></div>
      <p class="text-muted">Fill in your details and we'll reserve a time with your doctor.</p>
      <form #bookingForm="ngForm" (ngSubmit)="submit(bookingForm)" novalidate>
        <div class="row g-3">
          <div class="col-md-6"><label class="form-label" for="patientName">Patient name</label><input #nameInput id="patientName" class="form-control" name="patientName" [(ngModel)]="form.patientName" required minlength="3" #name="ngModel" placeholder="Your full name"><small class="text-danger" *ngIf="name.invalid && name.touched">Enter at least 3 characters.</small></div>
          <div class="col-md-6"><label class="form-label" for="email">Email</label><input id="email" type="email" class="form-control" name="email" [(ngModel)]="form.email" required email #email="ngModel" placeholder="you@example.com"><small class="text-danger" *ngIf="email.invalid && email.touched">Enter a valid email address.</small></div>
          <div class="col-md-6"><label class="form-label" for="phone">Phone number</label><input id="phone" class="form-control" name="phone" [(ngModel)]="form.phone" required pattern="[0-9]{10}" maxlength="10" #phone="ngModel" placeholder="10 digit number"><small class="text-danger" *ngIf="phone.invalid && phone.touched">Enter exactly 10 digits.</small></div>
          <div class="col-md-6"><label class="form-label" for="age">Age</label><input id="age" type="number" class="form-control" name="age" [(ngModel)]="form.age" required min="1" max="120" #age="ngModel" placeholder="Your age"><small class="text-danger" *ngIf="age.invalid && age.touched">Age must be between 1 and 120.</small></div>
          <div class="col-md-6"><label class="form-label d-block">Gender</label><label class="form-check form-check-inline"><input class="form-check-input" type="radio" name="gender" [(ngModel)]="form.gender" value="Female" required> Female</label><label class="form-check form-check-inline"><input class="form-check-input" type="radio" name="gender" [(ngModel)]="form.gender" value="Male" required> Male</label><label class="form-check form-check-inline"><input class="form-check-input" type="radio" name="gender" [(ngModel)]="form.gender" value="Other" required> Other</label><div class="text-danger small" *ngIf="bookingForm.submitted && !form.gender">Please select a gender.</div></div>
          <div class="col-md-6"><label class="form-label" for="department">Department</label><select id="department" class="form-select" name="department" [(ngModel)]="form.department" (ngModelChange)="form.doctor = ''" required #department="ngModel"><option value="">Select department</option><option *ngFor="let item of departments" [value]="item">{{ item }}</option></select><small class="text-danger" *ngIf="department.invalid && department.touched">Choose a department.</small></div>
          <div class="col-md-6"><label class="form-label" for="doctor">Doctor</label><select id="doctor" class="form-select" name="doctor" [(ngModel)]="form.doctor" required #doctor="ngModel" [disabled]="!form.department"><option value="">Select doctor</option><option *ngFor="let item of doctors[form.department] || []" [value]="item">{{ item }}</option></select><small class="text-danger" *ngIf="doctor.invalid && doctor.touched">Choose a doctor.</small></div>
          <div class="col-md-3"><label class="form-label" for="date">Date</label><input id="date" type="date" class="form-control" name="date" [(ngModel)]="form.date" [min]="today" required #date="ngModel"><small class="text-danger" *ngIf="date.invalid && date.touched">Choose today or a future date.</small></div>
          <div class="col-md-3"><label class="form-label" for="time">Time</label><input id="time" type="time" class="form-control" name="time" [(ngModel)]="form.time" required #time="ngModel"><small class="text-danger" *ngIf="time.invalid && time.touched">Choose a time.</small></div>
          <div class="col-12"><label class="form-label" for="reason">Reason for visit</label><textarea id="reason" class="form-control" rows="3" name="reason" [(ngModel)]="form.reason" required minlength="10" #reason="ngModel" placeholder="Tell us briefly how we can help"></textarea><small class="text-danger" *ngIf="reason.invalid && reason.touched">Please enter at least 10 characters.</small></div>
          <div class="col-12"><label class="form-check"><input class="form-check-input" type="checkbox" name="terms" [(ngModel)]="form.terms" required #terms="ngModel"><span class="form-check-label">I agree to the terms and conditions.</span></label><small class="text-danger" *ngIf="terms.invalid && (terms.touched || bookingForm.submitted)">Please accept before booking.</small></div>
        </div>
        <div class="preview-line mt-3">Booking for: <strong>{{ form.patientName || 'Your name will appear here' }}</strong></div>
        <div class="d-flex flex-wrap gap-2 mt-4"><button class="btn btn-primary" type="submit" [disabled]="bookingForm.invalid">Confirm appointment</button><button class="btn btn-outline-secondary" type="button" (click)="resetAppointmentForm(bookingForm)">Reset</button></div>
      </form>
    </section>
  `,
})
export class AppointmentFormComponent {
  @Output() appointmentBooked = new EventEmitter<Omit<Appointment, 'id' | 'status'>>();
  @ViewChild('nameInput') nameInput?: ElementRef<HTMLInputElement>;
  today = new Date().toISOString().slice(0, 10);
  departments = ['General Medicine', 'Cardiology', 'Dermatology', 'Orthopedics', 'Neurology'];
  doctors: Record<string, string[]> = {
    'General Medicine': ['Dr. Asha Mehta', 'Dr. Daniel Reed'], Cardiology: ['Dr. Maya Patel', 'Dr. James Wilson'],
    Dermatology: ['Dr. Nina Shah', 'Dr. Oliver Brown'], Orthopedics: ['Dr. Leo Martin', 'Dr. Priya Nair'],
    Neurology: ['Dr. Sara Kim', 'Dr. Ethan Clark'],
  };
  form = this.emptyForm();
  private emptyForm() { return { patientName: '', email: '', phone: '', age: null as number | null, gender: '', department: '', doctor: '', date: '', time: '', reason: '', terms: false }; }
  submit(ngForm: NgForm) {
    if (ngForm.invalid || !this.form.age) return;
    const { terms: _terms, ...appointment } = this.form;
    this.appointmentBooked.emit({ ...appointment, age: Number(appointment.age) });
    this.resetAppointmentForm(ngForm);
  }
  resetAppointmentForm(ngForm?: NgForm) { this.form = this.emptyForm(); ngForm?.resetForm(this.form); }
  focusPatientName() { this.nameInput?.nativeElement.focus(); }
}
