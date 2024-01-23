import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, catchError, throwError } from 'rxjs';
import { baseURL } from 'src/environments/environment';
import { TeacherAccountCertificates, TeacherAccountSettings, UpdateTeacherDecription, UpdateTeacherLanguage, UpdateTeacherSchedule, UpdateTeacherVideo } from '../interfaces/teacher-settings.interfaces';
import { LanguagesAccountSettings } from '../interfaces/user-settings.interfaces';

@Injectable({
  providedIn: 'root'
})
export class CurrentTeacherService {

  constructor(
    private http: HttpClient,
  ) { }

  private handleError(error: HttpErrorResponse) {
    return throwError(() => new Error(`${error.status}, ${error.statusText}`));
  }

  getCurrentTeacherSettings(): Observable<TeacherAccountSettings>{
    return this.http
      .get<TeacherAccountSettings>(`${baseURL}teacher-cabinet/current`)
      .pipe(catchError(this.handleError))
  }

  getCoutriesAll(): Observable<Array<{id: number, name: string}>>{
    return this.http
      .get<Array<{id: number, name: string}>>(`${baseURL}countries/all`)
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
