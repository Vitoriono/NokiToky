import { Component, OnInit } from '@angular/core';
import { TeachersService } from '../../services/teachers.service';
import {
  TeacherData,
  LanguageLevels
} from '../../interfaces/teacher-interfaces/teacher.interfaces';

@Component({
  selector: 'app-teacher-page',
  templateUrl: './teacher-page.component.html',
  styleUrls: ['./teacher-page.component.scss'],
})
export class TeacherPageComponent implements OnInit {
  constructor(private teacherServ: TeachersService) {}
  teacherDataArr: TeacherData = {
    id: 0,
    slug: '',
    imageUrl: '',
    videoUrl: '',
    name: '',
    teaches: [],
    talks: [],
    curentLessons: '',
    description: '',
    minPrice: 0,
    teacherRait: '',
    lessonsPrices: [],
  };

  getClass(prop: any) {
    if (prop == LanguageLevels.A1) return 'level-a-1';
    else if (prop == LanguageLevels.A2) return 'level-a-2';
    else if (prop == LanguageLevels.B1) return 'level-b-1';
    else if (prop == LanguageLevels.B2) return 'level-b-2';
    else if (prop == LanguageLevels.C1) return 'level-c-1';
    else if (prop == LanguageLevels.C2) return 'level-c-2';
    else if (prop == LanguageLevels.Native) return 'level-native';
    else return 'level-a-1';
  }

  ngOnInit(): void {
    this.teacherServ.getTeacherDataArr().subscribe((data: TeacherData) => {
      this.teacherDataArr = data;
    });
  }
}
