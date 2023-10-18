import { Injectable } from '@angular/core';
import {
  IAuth,
  IRegistration,
  ITokenResponse,
} from '../interfaces/auth.interfaces';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, catchError } from 'rxjs';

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

  authenticate(auth: IAuth): Observable<ITokenResponse> {
    this.headers.append('Content-Type', 'application/json');
    return this.http
      .post<ITokenResponse>('http://fakeURL/auth', auth, {
        headers: this.headers,
      })
      .pipe(
        catchError((error) => {
          console.log(`${error.status}, ${error.statusText}`);
          return [];
        })
      );
  }

  registrate(registration: IRegistration): Observable<string> {
    this.headers.append('Content-Type', 'application/json');
    return this.http
      .post<string>('http://fakeURL/regist', registration, {
        headers: this.headers,
      })
      .pipe(
        catchError((error) => {
          console.log(`${error.status}, ${error.statusText}`);
          return [];
        })
      );
  }

  requestRegistration(wizards: IRegistration) {
    this.registration = { ...this.registration, ...wizards };
    return this.registrate(this.registration);
  }
}
