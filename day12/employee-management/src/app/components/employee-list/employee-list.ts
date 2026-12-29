import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-employee-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './employee-list.html',
  styleUrl: './employee-list.css'
})
export class EmployeeList {

  employees = [
    { id: 1, name: 'Ravi', email: 'ravi@gmail.com', department: 'IT' },
    { id: 2, name: 'Priya', email: 'priya@gmail.com', department: 'HR' },
    { id: 3, name: 'Kiran', email: 'kiran@gmail.com', department: 'Finance' },
    { id: 4, name: 'Sita', email: 'sita@gmail.com', department: 'IT' },
    { id: 5, name: 'Arjun', email: 'arjun@gmail.com', department: 'Marketing' }
  ];

}
