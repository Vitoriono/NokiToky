import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse, HttpHeaders } from '@angular/common/http';
import { Observable, catchError, throwError } from 'rxjs';
import { baseURL } from 'src/environments/environment';
import { ITeacherRegistartion } from '../interfaces/teacher-registration.interface';

@Injectable({
  providedIn: 'root'
})
export class TeacherRegistrationService {
  constructor(private http: HttpClient) { }

  headers = new HttpHeaders();
  form = new FormData();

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

  formateDate(date: string){
    let formatedDate =  date.split(" ".repeat(8))
      .map((x: string) => x.trim())
      .reverse()
      .join('-')

    return new Date(formatedDate); 
  }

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
}


