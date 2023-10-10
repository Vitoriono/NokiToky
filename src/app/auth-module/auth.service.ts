import { Injectable } from '@angular/core';
import { IAuth, IRegistration } from '../interfaces/auth.interfaces';
import {
  HttpClient,
  HttpErrorResponse,
  HttpHeaders,
} from '@angular/common/http';
import { Observable, Subject, catchError, throwError } from 'rxjs';
import { baseURL } from 'src/environments/environment';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  constructor(private http: HttpClient) {}

  token!: string | null;
  payload: unknown;
  headers = new HttpHeaders();
  private subject$ = new Subject<IRegistration>();
  public value$ = this.subject$.asObservable();

  emitValue(registration: IRegistration) {
    this.subject$.next(registration);
  }

  private handleError(error: HttpErrorResponse) {
    return throwError(() => new Error(`${error.status}, ${error.statusText}`));
  }

  authenticate(auth: IAuth): Observable<IAuth> {
    this.headers.append('Content-Type', 'application/json');
    return this.http
      .post<IAuth>(`${baseURL}user/login`, auth, {
        headers: this.headers,
      })
      .pipe(catchError(this.handleError));
  }

  registrate(registration: IRegistration): Observable<IRegistration> {
    this.headers.append('Content-Type', 'application/json');
    return this.http
      .post<IRegistration>(`${baseURL}user/regist`, registration, {
        headers: this.headers,
      })
      .pipe(catchError(this.handleError));
  }

  // Further these methods will be used with token.

  storeUser(token: string, payload: unknown) {
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(payload));

    this.token = token;
    this.payload = payload;
  }

  logout() {
    this.token = null;
    this.payload = null;
    localStorage.clear();
  }
}
