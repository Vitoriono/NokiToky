import { Injectable } from '@angular/core';
import {
  LanguageLevels,
  TeacherApiResponse,
  Teacher,
  LessonDetails,
  ScheduleItem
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

  // scheduleList( daysWeek: number, outPutArray: ScheduleItem [], endWeekUTC?: Date) {
  //   if(endWeekUTC){
  //     for(let i=0; i<= daysWeek; daysWeek--){
  //       let days = new Date((endWeekUTC as any) - (8.64 * Math.pow(10, 7) * (daysWeek)))
  //           .toJSON().slice(0, 10);
  //             outPutArray.push({date: days, timeSlots: []})  
  //     }
  //   } else {
  //     for(let i=0; i<= daysWeek; daysWeek--){
  //       let days = new Date((new Date() as any) - (8.64 * Math.pow(10, 7) * (daysWeek)))
  //           .toJSON().slice(0, 10);

  //         if(daysWeek == 0) {
  //           outPutArray.push({date: days, timeSlots: []})
  //         } else {
  //           outPutArray.push({date: days, pastDay: true, timeSlots: []})
  //         }
  //     }
  //   }
  //   return outPutArray;
  // }
}
