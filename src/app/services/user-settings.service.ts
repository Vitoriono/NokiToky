import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { baseURL } from 'src/environments/environment';
import { LanguageData } from '../interfaces/user-settings.interfaces';
import { TimezoneData } from '../interfaces/user-settings.interfaces';
import { NewPassword }from 'src/app/interfaces/user-settings.interfaces';
@Injectable({
  providedIn: 'root'
})
export class UserSettingsService {
  headers = new HttpHeaders();
  constructor(
    private http: HttpClient
  ) { }
  
  getUserTimezones(): Observable<TimezoneData[]>{
    return this.http.get<TimezoneData[]>(`${baseURL}timezones/all`)
  }

  getUserLanguages(): Observable<LanguageData[]>{
    return this.http.get<LanguageData[]>(`${baseURL}languages/all`)
  }

  getUserTransactions() {
    return [
      { 
        transactionID: 'C1125643575474623',
        time: new Date("2023-04-07"),
        description: 'SETTINGS.LINES_TABLES.PACKAGE',
        packageID: 123265142,
        teacherName: 'Angela Camindo',
        amount: 70,
        status: 'SETTINGS.LINES_TABLES.COMPLETED'
      },
      { 
        transactionID: 'C1125643575474654',
        time: new Date("2023-04-07"),
        description: 'SETTINGS.LINES_TABLES.PACKAGE',
        packageID: 123265143,
        teacherName: 'Cristina Novak',
        amount: 70,
        status: 'SETTINGS.LINES_TABLES.COMPLETED'
      }
    ]
  }

  changePassword(pass: NewPassword): Observable<unknown>{
    return this.http.post(`${baseURL}user/change-password`, pass, {});
  }

}