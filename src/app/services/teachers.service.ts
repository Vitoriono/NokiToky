import { Injectable } from '@angular/core';
import {
  LanguageLevels,
  TeacherApiResponse,
  Teacher,
  LessonDetails,
} from '../interfaces/teacher.interfaces';
import { HttpClient } from '@angular/common/http';
import { map } from 'rxjs/operators';
import { Observable } from 'rxjs';
import { baseURL  } from 'src/environments/environment';  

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

  getSchedule(teacherId: number, currentWeek: Array<any>){
    return this.http.get(`${baseURL}teachers/schedule?id=${teacherId}&from=${currentWeek[0].date}&to=${currentWeek[6].date}`);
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
  
  // Method for filtration
  
  filterTeachers(nameTeacher?: string, languageId?: number, languageLevel?: string): Observable<Array<Teacher>> {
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

  getTeacherById(teacherId: number){
    return this.http.get<Teacher>(`${baseURL}teachers?id=${teacherId}`)
      .pipe(
        map((response) => {
            const minPrice = Math.min(
              ...response.languages.map((lang) => lang.price)
            );
            return { ...response, minPrice };
        })
      )
  }

  timeList = [
    '09:00',
    '09:30',
    '10:00',
    '10:30',
    '11:00',
    '11:30',
    '12:00',
    '12:30',
    '13:00',
    '13:30',
    '14:00',
    '14:30',
    '15:00',
    '15:30',
    '16:00',
    '17:30',
    '18:00',
    '18:30',
    '19:00',
    '19:30',
    '20:00',
    '20:30',
    '21:00',
    '22:30',
    '23:00',
    '23:30',
    '00:00',
    '00:30',
    '01:00',
    '01:30',
    '02:00',
    '02:30',
    '03:00',
    '03:30',
    '04:00',
    '04:30',
    '05:00',
    '05:30',
    '06:00',
    '06:30',
    '07:00',
    '07:30',
    '08:00',
    '08:30'
  ]
}
