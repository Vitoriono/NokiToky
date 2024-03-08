import { Injectable, signal } from '@angular/core';
import { HttpClient, HttpErrorResponse, HttpHeaders } from '@angular/common/http';
import { Observable, catchError, of, throwError } from 'rxjs';
import { LessonItem, SavedTeachers } from 'src/app/interfaces/lessons.interfaces';
import { baseURL } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class LessonsService {
  constructor(
    private http: HttpClient,
  ) { }

  getLessonsItem(): Observable<LessonItem[]> {
    return of([
      {
        name: 'Angela Camindo',
        date: new Date("2023-01-01"), 
        time: '05:00 pm', 
        photo: '../../../../assets/images/account-lesson-item-teacher-photo.png',
        flagIcon:  '../../../../assets/images/account-lesson-item-flag.svg'
      },
      {
        name: 'Anna Camindo',
        date: new Date("2023-01-01"), 
        time: '05:00 pm', 
        photo: '../../../../assets/images/account-lesson-item-teacher-photo.png',
        flagIcon:  '../../../../assets/images/account-lesson-item-flag.svg'
      },
      {
        name: 'Kate Camindo',
        date: new Date("2023-01-01"), 
        time: '05:00 pm', 
        photo: '../../../../assets/images/account-lesson-item-teacher-photo.png',
        flagIcon:  '../../../../assets/images/account-lesson-item-flag.svg'
      },
      {
        name: 'Andrea Camindo',
        date: new Date("2023-01-01"), 
        time: '05:00 pm', 
        photo: '../../../../assets/images/account-lesson-item-teacher-photo.png',
        flagIcon:  '../../../../assets/images/account-lesson-item-flag.svg'
      }
    ]);
  }

  headers = new HttpHeaders();
  savedTeachersCount = signal(0);

  private validateError(error: HttpErrorResponse) {
    return throwError(() => new Error(`${error.error.errors.teacherId[0]}`))
  }

  saveTeacher(teacherId: {teacherId: number}): Observable<unknown>{
    this.headers.append('Content-Type', 'application/json');
    return this.http
      .post<unknown>(`${baseURL}user-saved-teacher`, teacherId,  { headers: this.headers })
      .pipe(catchError(this.validateError));
  }

  getSavedTeachers(): Observable<SavedTeachers>{
    return this.http.get<SavedTeachers>(`${baseURL}user-saved-teacher/page`);
  }

  deleteSavedTeacher(teacherId: number): Observable<unknown> {
    return this.http.delete<unknown>(`${baseURL}user-saved-teacher/${teacherId}`);
  }
}
