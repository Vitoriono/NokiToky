import { Component } from '@angular/core';
import { TeachersService } from '../../services/teachers.service';
import { Teacher } from '../../interfaces/teacher.interfaces';

@Component({
  selector: 'app-teacher-directory',
  templateUrl: './teacher-directory.component.html',
  styleUrls: ['./teacher-directory.component.scss'],
})
export class TeacherDirectoryComponent {
  teachers: Teacher[] = [];
  constructor(private teacherServ: TeachersService) {}

  ngOnInit(): void {
    this.teacherServ.getDataTeachers().subscribe(
      (teachers) => {
        this.teachers = teachers;
      },
      (error) => {
        console.error('Error fetching teachers', error);
      }
    );
  }
}
