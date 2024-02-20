import { Component } from '@angular/core';
import { TeachersService } from '../../services/teachers.service';
import { Teacher } from '../../interfaces/teacher.interfaces';
import { Router } from '@angular/router';

@Component({
  selector: 'app-teacher-directory',
  templateUrl: './teacher-directory.component.html',
  styleUrls: ['./teacher-directory.component.scss'],
})
export class TeacherDirectoryComponent {
  constructor(
    private teacherServ: TeachersService, 
    private router: Router, 
  ) {}

  hideCatalogue!: boolean;
  showDropDownList!: boolean;

  teachers: Teacher[] = [];
  totalPages: number = 0;
  currentPage: number = 1;
  pageSize: number = 15;
  visiblePages: (number | string)[] = [];
  visibleTeachers: Teacher[] = [];
  pageCount!: number;
  resizeWindow: number = window.screen.width;

  completedRequest: boolean = false;

  ngOnInit(): void {
      this.teacherServ
        .getPaginateParams(this.pageSize, 1)
        .subscribe((teachers) => {
          console.log(teachers);
          this.completedRequest = true;
          this.visibleTeachers = teachers.items;
          this.pageCount = teachers.pageCount;
          this.setPages();
        });

      this.resizePage();
    }

      resizePage() {
    if (window.screen.width <= 377) {
      this.pageSize = 5;
    }
  }

    setPages(): void {
      this.totalPages = this.pageCount;
      this.visiblePages = [];

      if (this.totalPages <= 5) {
        for (let i = 1; i <= this.totalPages; i++) {
          this.visiblePages.push(i);
        }
      } else {
        this.visiblePages.push(1);

        if (this.currentPage <= 3) {
          for (let i = 2; i <= 4; i++) {
            this.visiblePages.push(i);
          }
          this.visiblePages.push('. . .');
          this.visiblePages.push(this.totalPages);
        } else if (this.currentPage >= this.totalPages - 2) {
          this.visiblePages.push('. . .');
          for (let i = this.totalPages - 3; i <= this.totalPages; i++) {
            this.visiblePages.push(i);
          }
        } else {
          this.visiblePages.push('. . .');
          for (let i = this.currentPage - 1; i <= this.currentPage + 1; i++) {
            this.visiblePages.push(i);
          }
          this.visiblePages.push('. . .');
          this.visiblePages.push(this.totalPages);
        }
      }
    }

    previousPage(): void {
      if (this.currentPage > 1) {
        this.teacherServ
          .getPaginateParams(this.pageSize, this.currentPage--)
          .subscribe((teachers) => {
            this.visibleTeachers = teachers.items;
          });
        this.setPages();
      }
    }

    nextPage(): void {
      if (this.currentPage < this.totalPages) {
        this.teacherServ
          .getPaginateParams(this.pageSize, this.currentPage++)
          .subscribe((teachers) => {
            this.visibleTeachers = teachers.items;
          });
        this.setPages();
      }
    }

    changePage(page: any): void {
      if (isNaN(page)) return;
      this.currentPage = page;
      this.teacherServ
        .getPaginateParams(this.pageSize, page)
        .subscribe((teachers) => {
          this.visibleTeachers = teachers.items;
        });
      this.setPages();
    }

  getTeacherInfo(teacherId: number) {
    localStorage.removeItem('duringLogging');
    this.router.navigate(['/teacher-page'], { queryParams: { teacher: teacherId }} );
  }
}
