import { Injectable } from '@angular/core';

export interface Student {
  id: number;
  name: string;
  rollNumber: string;
  department: string;
  email: string;
  phone: string;
  year: number;
  image: string;
}

@Injectable({ providedIn: 'root' })
export class StudentService {
  private students: Student[] = [
    { id: 101, name: 'Arjun Kumar', rollNumber: 'CSE101', department: 'CSE', email: 'arjun@college.edu', phone: '9876543210', year: 2, image: 'https://i.pravatar.cc/150?img=1' },
    { id: 102, name: 'Priya Sharma', rollNumber: 'CSE102', department: 'CSE', email: 'priya@college.edu', phone: '9876543211', year: 3, image: 'https://i.pravatar.cc/150?img=5' },
    { id: 103, name: 'Ravi Patel', rollNumber: 'ECE101', department: 'ECE', email: 'ravi@college.edu', phone: '9876543212', year: 2, image: 'https://i.pravatar.cc/150?img=3' },
    { id: 104, name: 'Sneha Reddy', rollNumber: 'ECE102', department: 'ECE', email: 'sneha@college.edu', phone: '9876543213', year: 4, image: 'https://i.pravatar.cc/150?img=9' },
    { id: 105, name: 'Karthik Nair', rollNumber: 'IT101', department: 'IT', email: 'karthik@college.edu', phone: '9876543214', year: 1, image: 'https://i.pravatar.cc/150?img=7' },
    { id: 106, name: 'Divya Menon', rollNumber: 'IT102', department: 'IT', email: 'divya@college.edu', phone: '9876543215', year: 3, image: 'https://i.pravatar.cc/150?img=10' },
  ];

  getAll(): Student[] { return this.students; }

  getById(id: number): Student | undefined {
    return this.students.find(s => s.id === id);
  }

  getByDepartment(dept: string): Student[] {
    return this.students.filter(s => s.department === dept);
  }
}
