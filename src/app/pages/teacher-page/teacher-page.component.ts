import { Component, OnInit, OnDestroy, HostListener } from '@angular/core';
import { TeachersService } from '../../services/teachers.service';
import { Teacher } from '../../interfaces/teacher.interfaces';
import { Router } from '@angular/router';
import { FooterService } from 'src/app/services/footer.service';

@Component({
  selector: 'app-teacher-page',
  templateUrl: './teacher-page.component.html',
  styleUrls: ['./teacher-page.component.scss'],
})
export class TeacherPageComponent implements OnInit, OnDestroy {
  teach: any;
  constructor(
    private teacherServ: TeachersService,
    private router: Router,
    private footerService: FooterService
  ) {}
  teacherDataArr: Teacher = {
    id: 0,
    slug: '',
    photo: '',
    video: '',
    fullName: '',
    completedLessons: '',
    description: '',
    minPrice: 0,
    teacherRait: '',
    lessonsPrices: [],
    languages: [],
  };

  languageLevelsStyles: { [key: string]: string } =
    this.teacherServ.languageLevelsStyles;

  getClass(prop: any) {
    return this.languageLevelsStyles[prop] || 'level-a-1';
  }

  showAllTeachers() {
    this.router.navigate(['/teacher-directory']);
  }

  ngOnInit(): void {
    this.teacherDataArr = this.teacherServ.teacherDataArr;
    this.checkScreenSize();
  }

  checkScreenSize() {
    if (window.screen.width >= 377) {
      this.footerService.removeFooterMobileContent();
    } else {
      this.footerService.checkIfMobile();
    }
  }

  @HostListener('window:resize', ['$event'])
  onResize(event: Event) {
    this.checkScreenSize();
  }

  ngOnDestroy(): void {
    this.footerService.removeFooterMobileContent();
  }
}
