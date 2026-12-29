import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-employee-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './employee-dashboard.html',
  styleUrl: './employee-dashboard.css'
})
export class EmployeeDashboard {

  employee = {
    name: 'Ravi Kumar',
    email: 'employee@gmail.com',
    department: 'IT',
    designation: 'Software Developer'
  };

  tasks = [
    { id: 1, title: 'Learn Angular', status: 'Pending' },
    { id: 2, title: 'Complete TypeScript', status: 'In Progress' },
    { id: 3, title: 'Build Employee App', status: 'Completed' },
    { id: 4, title: 'Practice Routing', status: 'Pending' }
  ];

}
