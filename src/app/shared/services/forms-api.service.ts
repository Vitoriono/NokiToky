import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { baseURL } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class FormsApiService {

  constructor(private http: HttpClient) { }

  getAllInterests(): Observable<Array<{id: number, name: string}>>{
    return this.http
      .get<Array<{id: number, name: string}>>(`${baseURL}interests/all`)
  }

  getAllLanguage(): Observable<Array<{id: number, name: string, slug: string, icon: string}>>{
    return this.http
        .get<Array<{id: number, name: string, slug: string, icon: string}>>(`${baseURL}languages/all`)
  }

  getCountryFlags(imgUrl: string): Observable<Blob>{
    return this.http
      .get(imgUrl, { responseType: 'blob' });
  }
}
