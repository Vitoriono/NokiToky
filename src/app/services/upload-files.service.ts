import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse, HttpHeaders } from '@angular/common/http';
import { Observable, catchError, throwError } from 'rxjs';
import { baseURL } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class UploadFilesService {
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
    return  date.split(" ".repeat(8))
      .map((x: string) => x.trim())
      .reverse()
      .join('-')
  }

  validExistItem(addCount: number, deleteCount: number){
    return addCount === deleteCount ?
      true :
      false;
  }

  private handleError(error: HttpErrorResponse) {
    return throwError(() => new Error(`${error.status}, ${error.statusText}`));
  }

  public upload(): Observable<unknown> {
    this.headers.append('Content-Type', 'multipart/form-data');
    return this.http.post(`${baseURL}teacher/upload`, this.form, {headers: this.headers})
      .pipe(catchError(this.handleError));
  }

  
}


