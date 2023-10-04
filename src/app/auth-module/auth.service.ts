import { Injectable } from '@angular/core';
import { IAuth, IRegistration } from '../interfaces/auth.interfaces';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { BehaviorSubject, Observable, Subject, catchError, map } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  constructor(private http: HttpClient) {}

  headers = new HttpHeaders();
  private subject$ = new BehaviorSubject<any | IRegistration>({});
  public value$ = this.subject$.asObservable();

  emitValue(registration: IRegistration) {
    this.subject$.next(registration);
  }

  authentication(auth: IAuth): Observable<IAuth> {
    this.headers.append('Content-Type', 'application/json');
    return this.http
      .post<IAuth>('http://fakeURL/auth', auth, {
        headers: this.headers,
      })
      .pipe(
        catchError((error) => {
          console.log(`${error.status}, ${error.statusText}`);
          return [];
        })
      );
  }

  registration(registration: IRegistration): Observable<IRegistration> {
    this.headers.append('Content-Type', 'application/json');
    return this.http
      .post<IRegistration>('http://fakeURL/regist', registration, {
        headers: this.headers,
      })
      .pipe(
        catchError((error) => {
          console.log(`${error.status}, ${error.statusText}`);
          return [];
        })
      );
  }
}
