import { Component } from '@angular/core';
import { TeachersService } from '../../services/teachers.service';
import { Teacher } from '../../interfaces/teacher.interfaces';
import { Router } from '@angular/router';
import { FooterService } from 'src/app/services/footer.service';


@Component({
  selector: 'app-teacher-directory',
  templateUrl: './teacher-directory.component.html',
  styleUrls: ['./teacher-directory.component.scss'],
})
export class TeacherDirectoryComponent {
  teachers: Teacher[] = [];
  totalPages: number =  0 ;
  currentPage: number = 1;
  pageSize: number = 15;
  visiblePages: (number | string)[]= [];
  visibleTeachers: Teacher[] = [];
  searchValue: string = '';
  constructor(private teacherServ: TeachersService,
    private router: Router,
    private footerService: FooterService) {}

  searchByName(): void {
    if (this.searchValue == ''){
      this.setPages()
    }
    else {
    const searchValueLowerCase = this.searchValue.toLowerCase();
    this.visibleTeachers = this.teachers.filter((teacher) =>
      teacher.fullName.toLowerCase().includes(searchValueLowerCase)
    );
  }
  }

  ngOnInit(): void {
    this.teacherServ.getDataTeachers().subscribe(
      (teachers) => {
        this.teachers = teachers;
        
        
        for (let i = 0; i < 10; i++) {
          for (let j = 0; j < 12 ; j++) {
            this.teachers.push({ ...this.teachers[j] });
          }
          //УДАЛИТЬ ЦИКЛ. Установлен временно для проверки работы пагинации 
        }
        this.setPages()
      },
      (error) => {
        console.error('Error fetching teachers', error);
      }
    );
  }

  setPages(): void {
    this.searchValue = "";
    this.totalPages = Math.ceil(this.teachers.length / this.pageSize);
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

    const startIndex = (this.currentPage - 1) * this.pageSize;
    const endIndex = Math.min(startIndex + this.pageSize - 1, this.teachers.length - 1);

    this.visibleTeachers = this.teachers.slice(startIndex, endIndex + 1);
  }

  previousPage(): void {
    if (this.currentPage > 1) {
      this.currentPage--;
      this.setPages();
    }
  }

  nextPage(): void {

    if (this.currentPage < this.totalPages) {
      this.currentPage++;
      this.setPages();
    }
  }

  changePage(page: any): void {
    if (isNaN(page)) return
    this.currentPage = page;
    this.setPages();
  }

  getTeacherInfo(teacher: Teacher){
    this.footerService.checkIfMobile();
    this.teacherServ.getTeacherDataInfo(teacher)
    this.router.navigate(['/teacher-page']);
  }
}
