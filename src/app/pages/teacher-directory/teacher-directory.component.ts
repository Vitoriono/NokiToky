import { Component } from '@angular/core';
import { TeachersService } from '../../services/teachers.service';
import { Teacher } from '../../interfaces/teacher.interfaces';
import { Router } from '@angular/router';
import { CurrentUserService } from 'src/app/services/current-user.service';

@Component({
  selector: 'app-teacher-directory',
  templateUrl: './teacher-directory.component.html',
  styleUrls: ['./teacher-directory.component.scss'],
})
export class TeacherDirectoryComponent {
  constructor(private teacherServ: TeachersService, 
    private router: Router, 
    private currentUserService: CurrentUserService
    ) {}

  hideCatalogue!: boolean;
  showDropDownList!: boolean;

  teachers: Teacher[] = [];
  totalPages: number = 0;
  currentPage: number = 1;
  pageSize: number = 15;
  // pageSize: number = 1;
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

    


// REMOVE THIS CODE WHEN THE QUANTITY OF TEACHERS  IS MORE THAN 15! IT'S FOR DEMONSTRATE.

  //   ngOnInit(): void {
  //     this.currentUserService.checkCurentUser()
      
  //   this.teacherServ.getDataTeachers().subscribe(
  //     (teachers) => {
  //       this.completedRequest = true;
  //       this.teachers = teachers;

  //       for (let i = 0; i < 10; i++) {
  //         for (let j = 0; j < 12; j++) {
  //           this.teachers.push({ ...this.teachers[j] });
  //         }
  //         //УДАЛИТЬ ЦИКЛ. Установлен временно для проверки работы пагинации
  //       }
  //       this.setPages();
  //     },
  //     (error) => {
  //       console.error('Error fetching teachers', error);
  //     }
  //   );
  //   this.resizePage();
  // }

  // resizePage() {
  //   if (window.screen.width <= 377) {
  //     this.pageSize = 5;
  //   }
  // }

  // setPages(): void {
  //   this.totalPages = Math.ceil(this.teachers.length / this.pageSize);
  //   this.visiblePages = [];

  //   if (this.totalPages <= 5) {
  //     for (let i = 1; i <= this.totalPages; i++) {
  //       this.visiblePages.push(i);
  //     }
  //   } else {
  //     this.visiblePages.push(1);
  //     if (this.currentPage <= 3) {
  //       for (let i = 2; i <= 4; i++) {
  //         this.visiblePages.push(i);
  //       }
  //       this.visiblePages.push('. . .');
  //       this.visiblePages.push(this.totalPages);
  //     } else if (this.currentPage >= this.totalPages - 2) {
  //       this.visiblePages.push('. . .');
  //       for (let i = this.totalPages - 3; i <= this.totalPages; i++) {
  //         this.visiblePages.push(i);
  //       }
  //     } else {
  //       this.visiblePages.push('. . .');
  //       for (let i = this.currentPage - 1; i <= this.currentPage + 1; i++) {
  //         this.visiblePages.push(i);
  //       }
  //       this.visiblePages.push('. . .');
  //       this.visiblePages.push(this.totalPages);
  //     }
  //   }

  //   const startIndex = (this.currentPage - 1) * this.pageSize;
  //   const endIndex = Math.min(
  //     startIndex + this.pageSize - 1,
  //     this.teachers.length - 1
  //   );

  //   this.visibleTeachers = this.teachers.slice(startIndex, endIndex + 1);
    
  // }

  // previousPage(): void {
  //   if (this.currentPage > 1) {
  //     this.currentPage--;
  //     this.setPages();
  //   }
  // }

  // nextPage(): void {
  //   if (this.currentPage < this.totalPages) {
  //     this.currentPage++;
  //     this.setPages();
  //   }
  // }

  // changePage(page: any): void {
  //   if (isNaN(page)) return;
  //   this.currentPage = page;
  //   this.setPages();
  // }

  // getTeacherInfo(teacherId: number) {
  //   localStorage.removeItem('duringLogging');
  //   this.router.navigate(['/teacher-page'], { queryParams: { teacher: teacherId }} );
  // }

  // getTeacherInfo(teacher: Teacher) {
  //   this.router.navigate(['/teacher-page', { teacher: JSON.stringify(teacher) }]);
  // }
}
