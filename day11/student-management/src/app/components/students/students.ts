import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { StudentService, Student } from '../../services/student';
import { StudentCard } from '../student-card/student-card';

@Component({
  selector: 'app-students',
  imports: [CommonModule, StudentCard, RouterLink],
  templateUrl: './students.html',
  styleUrl: './students.css'
})
export class Students implements OnInit {
  students: Student[] = [];
  department: string | null = null;

  constructor(private route: ActivatedRoute, private studentService: StudentService) {}

  ngOnInit() {
    this.route.queryParamMap.subscribe(params => {
      this.department = params.get('department');
      this.students = this.department
        ? this.studentService.getByDepartment(this.department)
        : this.studentService.getAll();
    });
  }
}
