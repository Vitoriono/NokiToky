import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse, HttpHeaders } from '@angular/common/http';
import { Observable, catchError, throwError } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UploadFilesService {
  constructor(private http: HttpClient) { }

  headers = new HttpHeaders();
  form = new FormData();

  private handleError(error: HttpErrorResponse) {
    return throwError(() => new Error(`${error.status}, ${error.statusText}`));
  }

  public upload(): Observable<unknown> {
    this.headers.append('Content-Type', 'multipart/form-data');
    return this.http.post('http://localhost:3000/upload', this.form, {headers: this.headers})
      .pipe(catchError(this.handleError));
  }
}


