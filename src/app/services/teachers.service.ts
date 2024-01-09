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
  teacherDataArr!: Teacher;
  currentTeacherId: number | undefined;


  private info = new BehaviorSubject<LessonDetails[]>([{
    teacherId: 0,
    languageId: 0,
    scheduled: '',
    duration: '',
  }]);
  lessonDetails = this.info.asObservable();


  constructor(private http: HttpClient) {}

  setlessonDetails(data: LessonDetails []) {
    this.info.next(data);
  }

  getTeacherDataInfo(teacherData: Teacher){
    this.teacherDataArr = teacherData;
    this.currentTeacherId = teacherData.id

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

  bookLesson(lesson: LessonDetails): Observable<unknown>{
    return this.http.post(`${baseURL}lessons/book`, lesson, {});
  }

  getSchedule(){
    return this.http.get(`${baseURL}teachers/schedule?id=${this.currentTeacherId}`);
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
}
