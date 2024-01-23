import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, catchError, throwError } from 'rxjs';
import { baseURL } from 'src/environments/environment';
import { TeacherAccountSettings, UpdateTeacherLanguage } from '../interfaces/teacher-settings.interfaces';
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

  createLanguageItem(languageItem: UpdateTeacherLanguage): Observable<unknown> {
    return this.http.put<unknown>(`${baseURL}teacher-cabinet/create-language`, languageItem);
  }

  updateLanguageItem(languageItem: UpdateTeacherLanguage): Observable<unknown> {
    return this.http.put<unknown>(`${baseURL}teacher-cabinet/update-language`, languageItem);
  }

  deleteLanguageItem(languageId: number): Observable<unknown> {
    return this.http.delete<unknown>(`${baseURL}teacher-cabinet/delete-language?languageId=${languageId}`);
  }
}
