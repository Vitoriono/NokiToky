import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse, HttpHeaders } from '@angular/common/http';
import { Observable, catchError, throwError } from 'rxjs';
import { baseURL } from 'src/environments/environment';
import { ITeacherRegistartion, ValiadateTeacher } from '../interfaces/teacher-registration.interface';

@Injectable({
  providedIn: 'root'
})
export class TeacherRegistrationService {
  constructor(private http: HttpClient) { }

  headers = new HttpHeaders();
  form = new FormData();

  private validateError(error: HttpErrorResponse) {
    return throwError(() => new Error(`${error.error.errors.isAdult[0]}`))
  }

  fromBlobToBase64(blob: Blob): Observable<string> {
     let reader = new FileReader();
      reader.readAsDataURL(blob);
      return new Observable<string>((subscriber: any) => {
        reader.onload = function() {
          let converted = <string>reader.result;
          subscriber.next(converted);
        }
      })
  }

  formateDate(date: string) {
    return `${date.slice(-4)}-${date.slice(2, 4)}-${date.slice(0, 2)}`;
  };

  formateDateForShow(date: string) {
    let year = date.slice(0, 4);
    let mounth =  date.slice(5, 7);
    let day = date.slice(-2);

    return `${day}${mounth}${year}`
  };

  validExistItem(addCount: number, deleteCount: number){
    return addCount === deleteCount ?
      true :
      false;
  }

  private handleError(error: HttpErrorResponse) {
    return throwError(() => new Error(`${error.status}, ${error.statusText}`));
  }

  public teacherRegistrate(registrate: ITeacherRegistartion): Observable<unknown> {
    this.headers.append('Content-Type', 'application/json');
    return this.http.post<ITeacherRegistartion>(`${baseURL}teacher-application/register`, registrate, {headers: this.headers})
      .pipe(catchError(this.handleError));
  }

  validateTeacherRegister(register: ValiadateTeacher): Observable<unknown>{
    return this.http.post<unknown>(`${baseURL}teacher-application/validate-register`, register, {headers: this.headers})
    .pipe(catchError(this.validateError));
  }
}


