import { Component, OnInit } from '@angular/core';
import { TeachersService } from '../../services/teachers.service';
import {
  LanguageLevels,
  TeacherDataMain
} from '../../interfaces/teacher.interfaces';

@Component({
  selector: 'app-teacher-page',
  templateUrl: './teacher-page.component.html',
  styleUrls: ['./teacher-page.component.scss'],
})
export class TeacherPageComponent implements OnInit {
  constructor(private teacherServ: TeachersService) {}
  teacherDataArr: TeacherDataMain = {
    id: 0,
    slug: '',
    photo: '',
    videoUrl: '',
    name: '',
    teaches: [],
    talks: [],
    curentLessons: '',
    description: '',
    minPrice: 0,
    teacherRait: '',
    lessonsPrices: [],
    languages: [],
  };

  languageLevelsStyles: { [key: string]: string } = this.teacherServ.languageLevelsStyles
  
  getClass(prop: any) {
    return this.languageLevelsStyles[prop] || 'level-a-1';
  }

  ngOnInit(): void {
    this.teacherServ.getTeacherDataArr().subscribe((data: TeacherDataMain) => {
      this.teacherDataArr = data;
    });
  }
}
