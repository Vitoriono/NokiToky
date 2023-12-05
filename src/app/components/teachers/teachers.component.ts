// import { Component } from '@angular/core';
// import { TeachersService } from '../../services/teachers.service';
// import { Teacher } from 'src/app/interfaces/teacher.interfaces';

// @Component({
//   selector: 'app-teachers',
//   templateUrl: './teachers.component.html',
//   styleUrls: ['./teachers.component.scss']
// })
// export class TeachersComponent {
//   teachers: Teacher[] = [];

//   constructor ( private teachersService: TeachersService) { }

//   ngOnInit(): void {
//     this.teachersService.getDataTeachers().subscribe(
//     (teachers) => {
//       this.teachers = teachers;
//     },
//     (error) => {
//       console.error('Error fetching teachers', error);
//     }
//     );
//   }
// }

import { Component } from '@angular/core';
import { TeachersService } from '../../services/teachers.service';
import { Teacher } from '../../interfaces/teacher.interfaces';
import { Router } from '@angular/router';
import { FooterService } from 'src/app/services/footer.service';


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
    private footerService: FooterService
  ) {}

  showTeacherDirectory() {
    this.router.navigate(['/teacher-directory']);
  }

  getTeacherInfo(teacher: Teacher){
    this.footerService.checkIfMobile();
    this.teachersService.getTeacherDataInfo(teacher)
    this.router.navigate(['/teacher-page']);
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
