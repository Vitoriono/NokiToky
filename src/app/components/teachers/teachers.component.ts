import { Component} from '@angular/core';
import { TeachersService } from '../../services/teachers.service';
import { Teacher } from '../../interfaces/teacher.interfaces';
import { Router } from '@angular/router';


@Component({
  selector: 'app-teachers',
  templateUrl: './teachers.component.html',
  styleUrls: ['./teachers.component.scss'],
})
export class TeachersComponent {
  teachers: Teacher[] = [];

  constructor(
    private teachersService: TeachersService,
    private router: Router,
  ) {}

  showTeacherDirectory() {
    this.router.navigate(['/teacher-directory']);
  }

  getTeacherInfo(teacherId: number){
    localStorage.removeItem('duringLogging');
    this.router.navigate(['/teacher-page'], { queryParams: { teacher: teacherId }} );
  }

  ngOnInit(): void {
    this.teachersService.getDataTeachers().subscribe(
      (teachers) => {
        this.teachers = teachers;
      },
      (error) => {
        console.error('Error fetching teachers', error);
      }
    );
  }
}
