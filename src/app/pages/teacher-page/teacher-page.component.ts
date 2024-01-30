import { Component, OnInit} from '@angular/core';
import { TeachersService } from '../../services/teachers.service';
import { Teacher, LessonDetails } from '../../interfaces/teacher.interfaces';
import { ActivatedRoute, Router } from '@angular/router';
import { CurrentUserService } from 'src/app/services/current-user.service';

@Component({
  selector: 'app-teacher-page',
  templateUrl: './teacher-page.component.html',
  styleUrls: ['./teacher-page.component.scss'],
})
export class TeacherPageComponent implements OnInit {
  teach: any;
  talksCount: number = 0;
  teachCount: number = 0;
  reservedLessons: LessonDetails [] = [];
  constructor(
    private route: ActivatedRoute,
    private teachersService: TeachersService,
    private router: Router,
    private currentUserService: CurrentUserService
  ) { }
  currentTeacher: Teacher = {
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
    this.teachersService.languageLevelsStyles;

  ngOnInit(): void {
    this.currentUserService.checkCurentUser()

    this.route.paramMap.subscribe(params => {
      const teacherData = params.get('teacher');
      if (teacherData) {
        this.currentTeacher = JSON.parse(teacherData) as Teacher;
      }
    });
    this.talksCount = this.currentTeacher.languages.filter(
      (talk) => talk.usage === 'Talks'
    ).length;
    this.teachCount = this.currentTeacher.languages.filter(
      (teach) => teach.usage === 'Teaches'
    ).length;
  }

  updateReservedLessons(newReservedLessons: any[]) {
    this.reservedLessons = newReservedLessons;
  }

  bookLesson() {
    this.reservedLessons.forEach((element: LessonDetails) => {
      this.teachersService.bookLesson(element).subscribe((data) => {});
    });
  }

  getClass(prop: any) {
    return this.languageLevelsStyles[prop] || 'level-a-1';
  }

  showAllTeachers() {
    this.router.navigate(['/teacher-directory']);
  }
}
