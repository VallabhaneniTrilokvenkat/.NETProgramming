import { Injectable, signal } from '@angular/core';
import { JobApplication } from './application.model';

@Injectable({ providedIn: 'root' })
export class ApplicationService {
  private readonly applications = signal<JobApplication[]>([]);
  getAllApplications(): JobApplication[] { return this.applications(); }
  getApplicationById(id: string): JobApplication | undefined { return this.applications().find(item => item.id === id); }
  addApplication(application: JobApplication): void { this.applications.update(items => [{ ...application, id: crypto.randomUUID() }, ...items]); }
  deleteApplication(id: string): void { this.applications.update(items => items.filter(item => item.id !== id)); }
}
