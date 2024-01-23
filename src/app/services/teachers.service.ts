import { Injectable } from '@angular/core';
import {
  LanguageLevels,
  TeacherApiResponse,
  Teacher,
  LessonDetails
} from '../interfaces/teacher.interfaces';
import { HttpClient } from '@angular/common/http';
import { map } from 'rxjs/operators';
import { Observable } from 'rxjs';
import { baseURL  } from 'src/environments/environment';
import { BehaviorSubject } from 'rxjs';


@Injectable({
  providedIn: 'root',
})
export class TeachersService {
  constructor(private http: HttpClient) {}

  languageLevelsStyles: { [key: string]: string } = {
    [LanguageLevels.A1]: 'level-a1',
    [LanguageLevels.A2]: 'level-a2',
    [LanguageLevels.B1]: 'level-b1',
    [LanguageLevels.B2]: 'level-b2',
    [LanguageLevels.C1]: 'level-c1',
    [LanguageLevels.C2]: 'level-c2',
    [LanguageLevels.Native]: 'level-native',
  };

  bookLesson(lesson: LessonDetails): Observable<unknown>{
    return this.http.post(`${baseURL}lessons/book`, lesson, {});
  }

  getSchedule(teacherId: number){
    return this.http.get(`${baseURL}teachers/schedule?id=${teacherId}`);
  }

  getDataTeachers(): Observable<Teacher[]> {
    return this.http.get<TeacherApiResponse>(`${baseURL}teachers/page`).pipe(
      map((response) => {
        return response.items.map((teacher) => {
          const minPrice = Math.min(
            ...teacher.languages.map((lang) => lang.price)
          );
          return { ...teacher, minPrice };

        });
      })
    );
  }

    // МАССИВ currentScheduleArray ВРЕМЕННО ДЛЯ ДЕМОНСТРАЦИИ РАБОТЫ.
  // ПОЗЖЕ МАССИВ УБРАТЬ И РАСКОМЕНТИРОВАТЬ СТРОКУ 'this.currentScheduleArray = data;' В ngOnInit
  // в teacher-schedule.component.ts
  currentScheduleArray = [
    {
      date: '2024-13-01',
      timeSlots: [
        { start: '09:00:00.0000000', finish: '10:00:00.0000000' },
        { start: '10:00:00.0000000', finish: '11:00:00.0000000' },
        { start: '11:00:00.0000000', finish: '12:00:00.0000000' },
        { start: '12:00:00.0000000', finish: '13:00:00.0000000' },
      ],
    },
    {
      date: '2024-12-01',
      timeSlots: [
        { start: '09:00:00.0000000', finish: '10:00:00.0000000' },
        { start: '10:00:00.0000000', finish: '11:00:00.0000000' },
        { start: '11:00:00.0000000', finish: '12:00:00.0000000' },
        { start: '12:00:00.0000000', finish: '13:00:00.0000000' },
        { start: '13:00:00.0000000', finish: '14:00:00.0000000' },
        { start: '15:00:00.0000000', finish: '16:00:00.0000000' },
        { start: '16:00:00.0000000', finish: '17:00:00.0000000' },
        { start: '17:00:00.0000000', finish: '18:00:00.0000000' },
      ],
    },
    {
      date: '2024-15-01',
      timeSlots: [
        { start: '12:00:00.0000000', finish: '13:00:00.0000000' },
        { start: '13:00:00.0000000', finish: '14:00:00.0000000' },
        { start: '15:00:00.0000000', finish: '16:00:00.0000000' },
        { start: '16:00:00.0000000', finish: '17:00:00.0000000' },
        { start: '17:00:00.0000000', finish: '18:00:00.0000000' },
      ],
    },
    {
      date: '2024-14-01',
      timeSlots: [
        { start: '09:00:00.0000000', finish: '10:00:00.0000000' },
        { start: '10:00:00.0000000', finish: '11:00:00.0000000' },
        { start: '11:00:00.0000000', finish: '12:00:00.0000000' },
        { start: '12:00:00.0000000', finish: '13:00:00.0000000' },
        { start: '13:00:00.0000000', finish: '14:00:00.0000000' },
        { start: '14:00:00.0000000', finish: '15:00:00.0000000' },
        { start: '15:00:00.0000000', finish: '16:00:00.0000000' },
        { start: '16:00:00.0000000', finish: '17:00:00.0000000' },
        { start: '17:00:00.0000000', finish: '18:00:00.0000000' },
      ],
    },
    {
      date: '2024-17-01',
      timeSlots: [
        { start: '09:00:00.0000000', finish: '10:00:00.0000000' },
        { start: '10:00:00.0000000', finish: '11:00:00.0000000' },
        { start: '11:00:00.0000000', finish: '12:00:00.0000000' },
        { start: '12:00:00.0000000', finish: '13:00:00.0000000' },
      ],
    },
    {
      date: '2024-21-01',
      timeSlots: [
        { start: '09:00:00.0000000', finish: '10:00:00.0000000' },
        { start: '10:00:00.0000000', finish: '11:00:00.0000000' },
        { start: '11:00:00.0000000', finish: '12:00:00.0000000' },
        { start: '12:00:00.0000000', finish: '13:00:00.0000000' },
      ],
    },
  ];
  
  // Method for filtration
  
  filterTeachers(nameTeacher: string, languageId: number, languageLevel: string): Observable<Array<Teacher>> {
    return this.http.get<TeacherApiResponse>(
      `${baseURL}teachers/page?phraze=${nameTeacher}&languageId=${languageId}&languageLevel=${languageLevel}`
      ).pipe(
      map((response) => {
        return response.items.map((teacher) => {
          const minPrice = Math.min(
            ...teacher.languages.map((lang) => lang.price)
          );
          return { ...teacher, minPrice };
        });
      })
    );
  }

  // Method for pagination

  getPaginateParams(pageSize: number, page: number): Observable<TeacherApiResponse> {
    return this.http.get<TeacherApiResponse>(`${baseURL}teachers/page?pageSize=${pageSize}&page=${page}`);
  }
}
