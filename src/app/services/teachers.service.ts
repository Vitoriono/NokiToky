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
    console.log(this.teacherDataArr)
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

  private hideFooter$ = new Subject<boolean>();
  public hideItemValue$ = this.hideFooter$.asObservable();

  setHideFooter(toggleHide: boolean): void {
    this.hideFooter$.next(toggleHide);
  }
}
