import { Injectable } from '@angular/core';
import { IAuth, IRegistration } from 'src/app/interfaces/auth.interfaces';
import {
  HttpClient,
  HttpHeaders,
  HttpErrorResponse,
} from '@angular/common/http';
import { Observable, catchError, throwError } from 'rxjs';
import { baseURL } from 'src/environments/environment';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  constructor(private http: HttpClient) {}

  registration!: IRegistration | undefined;
  headers = new HttpHeaders();

  setRegistration(registration: IRegistration) {
    this.registration = registration;
  }

  private handleError(error: HttpErrorResponse) {
    return throwError(() => new Error(`${error.status}, ${error.statusText}`));
  }

  authenticate(auth: IAuth): Observable<unknown> {
    this.headers.append('Content-Type', 'application/json');
    return this.http
      .post<IAuth>(`${baseURL}user/login`, auth, {

        headers: this.headers,
      })
      .pipe(catchError(this.handleError));
  }

  registrate(registration: IRegistration): Observable<string> {
    this.headers.append('Content-Type', 'application/json');
    return this.http
      .post<string>(`${baseURL}user/register`, registration, {
        headers: this.headers,
      })
      .pipe(catchError(this.handleError));
  }

  passwordRecovery(pass: string): Observable<unknown> {
    return this.http
      .post<string>(`${baseURL}user/forgot-password`, pass, {
        headers: this.headers,
      })
      .pipe(catchError(this.handleError));
  }

  requestRegistration(wizards: IRegistration) {
    this.registration = { ...this.registration, ...wizards };
    return this.registrate(this.registration);
  }

  logOut(): Observable<unknown>{
    return this.http.post(`${baseURL}user/logout`, {});
  }

  resetPassword(pass:{[key: string]: string}): Observable<unknown>{
        return this.http.post<string>(`${baseURL}user/reset-password`, pass, {});
  }

  validateToken(pass:{[key: string]: string}): Observable<unknown>{
    return this.http.post<string>(`${baseURL}user/validate-reset-token`, pass, {});
  }
}
