import { Injectable } from '@angular/core';
import {
  LanguageLevels,
  TeacherApiResponse,
  Teacher,
} from '../interfaces/teacher.interfaces';
import { HttpClient } from '@angular/common/http';
import { map } from 'rxjs/operators';
import { Observable, Subject } from 'rxjs';
import { baseURL  } from 'src/environments/environment';


@Injectable({
  providedIn: 'root',
})
export class TeachersService {
  teacherDataArr!: Teacher;
  constructor(private http: HttpClient) { }

  getTeacherDataInfo(teacherData: Teacher){
    this.teacherDataArr = teacherData
  }

  languageLevelsStyles: { [key: string]: string } = {
    [LanguageLevels.A1]: 'level-a1',
    [LanguageLevels.A2]: 'level-a2',
    [LanguageLevels.B1]: 'level-b1',
    [LanguageLevels.B2]: 'level-b2',
    [LanguageLevels.C1]: 'level-c1',
    [LanguageLevels.C2]: 'level-c2',
    [LanguageLevels.Native]: 'level-native',
  };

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

  getTeachersByParameter(param: string): Observable<Array<Teacher>> {
    return this.http.get<TeacherApiResponse>(`${baseURL}teachers/page?${param}`).pipe(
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







  getByLanguageSkill(id: number): Observable<Array<Teacher>> {
    return this.http.get<TeacherApiResponse>(`${baseURL}teachers/page?languageId=${id}`).pipe(
      map((response) => {
        return response.items.map((teacher) => {
          return { ...teacher };
        });
      })
    );
  }

  getAllLanguages(): Observable<Array<{id: number, name: string, slug: string, icon: string}>> {
    return this.http.get<Array<{id: number, name: string, slug: string, icon: string}>>(`${baseURL}languages/all`)
  }
}