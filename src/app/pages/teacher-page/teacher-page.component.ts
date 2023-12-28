import { Component, OnInit } from '@angular/core';
import { TeachersService } from '../../services/teachers.service';
import { Teacher, LessonDetails } from '../../interfaces/teacher.interfaces';
import { Router } from '@angular/router';

@Component({
  selector: 'app-teacher-page',
  templateUrl: './teacher-page.component.html',
  styleUrls: ['./teacher-page.component.scss'],
})
export class TeacherPageComponent implements OnInit {
  teach: any;
  talksCount: number = 0;
  teachCount: number = 0;
  lessonDetails: LessonDetails = 
  {
    teacherId: 0,
    languageId: 0,
    scheduled: '',
    duration: '',
  };
  constructor(
    private teachersService: TeachersService,
    private router: Router,
  ) {
    this.teachersService.lessonDetails.subscribe(data => {
      this.lessonDetails = data;
    });
  }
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
    this.teachersService.languageLevelsStyles;
  
  bookLesson(){
    this.teachersService.bookLesson(this.lessonDetails).subscribe((data) => {
    });
  } 

  getClass(prop: any) {
    return this.languageLevelsStyles[prop] || 'level-a-1';
  }

  showAllTeachers() {
    this.router.navigate(['/teacher-directory']);
  }

  ngOnInit(): void {
    this.teacherDataArr = this.teachersService.teacherDataArr;
    this.talksCount = this.teacherDataArr.languages.filter(talk => talk.usage === 'Talks').length;
    this.teachCount = this.teacherDataArr.languages.filter(teach => teach.usage === 'Teach').length;
  }


}
