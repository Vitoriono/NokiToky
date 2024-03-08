import { Injectable } from '@angular/core';
import {
  LanguageLevels,
  TeacherApiResponse,
  Teacher,
  LessonDetails
} from 'src/app/interfaces/teacher.interfaces';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { catchError, map } from 'rxjs/operators';
import { Observable, throwError } from 'rxjs';
import { baseURL  } from 'src/environments/environment';  
import { 
  TeacherAccountSettings, 
  UpdateTeacherLanguage, 
  UpdateTeacherSchedule, 
  UpdateTeacherVideo, 
  UpdateTeacherDecription, 
  TeacherAccountCertificates 
} from 'src/app/interfaces/teacher-settings.interfaces';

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
    return this.http.get<Teacher>(`${baseURL}teachers?id=${teacherId}`);
  }


  
  
  
  private handleError(error: HttpErrorResponse) {
    return throwError(() => new Error(`${error.status}, ${error.statusText}`));
  }

  getCurrentTeacherSettings(): Observable<TeacherAccountSettings>{
    return this.http
      .get<TeacherAccountSettings>(`${baseURL}teacher-cabinet/current`)
      .pipe(catchError(this.handleError))
  }

  getLanguagesAll(): Observable<Array<{id: number, name: string, slug: string, icon: string}>>{
    return this.http
      .get<Array<{id: number, name: string, slug: string, icon: string}>>(`${baseURL}languages/all`)
      .pipe(catchError(this.handleError))
  }

  getCoutriesAll(): Observable<Array<{id: number, name: string}>>{
    return this.http
      .get<Array<{id: number, name: string}>>(`${baseURL}countries/all`)
      .pipe(catchError(this.handleError))
  }

  // REST for Language 

  createLanguageItem(languageItem: UpdateTeacherLanguage): Observable<unknown> {
    return this.http.put<unknown>(`${baseURL}teacher-cabinet/create-language`, languageItem);
  }

  updateLanguageItem(languageItem: UpdateTeacherLanguage): Observable<unknown> {
    return this.http.put<unknown>(`${baseURL}teacher-cabinet/update-language`, languageItem);
  }

  deleteLanguageItem(languageId: number): Observable<unknown> {
    return this.http.delete<unknown>(`${baseURL}teacher-cabinet/delete-language?languageId=${languageId}`);
  }

  // REST for Education

  createEducationItem(languageItem: UpdateTeacherLanguage): Observable<unknown> {
    return this.http.put<unknown>(`${baseURL}teacher-cabinet/create-education`, languageItem);
  }

  updateEducationItem(languageItem: UpdateTeacherLanguage): Observable<unknown> {
    return this.http.put<unknown>(`${baseURL}teacher-cabinet/update-education`, languageItem);
  }

  deleteEducationItem(educationId: number): Observable<unknown> {
    return this.http.delete<unknown>(`${baseURL}teacher-cabinet/delete-education?educationId=${educationId}`);
  }

  // REST for Schedule

   createScheduleItem(scheduleItem: UpdateTeacherSchedule): Observable<unknown> {
    return this.http.put<unknown>(`${baseURL}teacher-cabinet/create-schedule-item`, scheduleItem);
  }


  deleteScheduleItem(scheduleId: number): Observable<unknown> {
    return this.http.delete<unknown>(`${baseURL}teacher-cabinet/delete-schedule-item?itemId=${scheduleId}`);
  }

  // REST for Description

  updateVideoItem(videoItem: UpdateTeacherVideo): Observable<unknown> {
    return this.http.put<unknown>(`${baseURL}teacher-cabinet/change-video`, videoItem);
  }

  updateDescriptionItem(descriptionItem: UpdateTeacherDecription): Observable<unknown> {
    return this.http.put<unknown>(`${baseURL}teacher-cabinet/update`, descriptionItem);
  }

  // REST for Certificates

  createCertificatesItem(certificateItem: UpdateTeacherLanguage): Observable<unknown> {
    return this.http.put<unknown>(`${baseURL}teacher-cabinet/create-certificate`, certificateItem);
  }

  updateCertificatesItem(certificateItem: TeacherAccountCertificates): Observable<unknown> {
    return this.http.put<unknown>(`${baseURL}teacher-cabinet/update-certificate`, certificateItem);
  }

  deleteCertificatesItem(certificateId: number): Observable<unknown> {
    return this.http.delete<unknown>(`${baseURL}teacher-cabinet/delete-certificate?certificateId=${certificateId}`);
  }
}
