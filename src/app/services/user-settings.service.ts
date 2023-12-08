import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { baseURL } from 'src/environments/environment';
import { LanguagesAccountSettings } from '../interfaces/user-settings.interfaces';
import { NewPassword }from 'src/app/interfaces/user-settings.interfaces';
@Injectable({
  providedIn: 'root'
})
export class UserSettingsService {
  headers = new HttpHeaders();
  constructor(
    private http: HttpClient
    ) { }
  // getUserAccountSettings() {
  //   return [
  //     {
  //       userFirstName: 'John',
  //       userLastName: 'Doe',
  //       userCountryFlag: 'US',
  //       userPhonePrefix: '+1',
  //       userPhoneNumber: '0983543478',
  //       userPhoneCode: { id: 1, phonePrefix: '+38', countryFlag: 'EN' },
  //       userTimezone: 'GMT',
  //       userLanguage: 'en',
  //       userPhoto: '../../../../assets/images/account-settings-photo.png'
  //     }
  //   ]
  // }
  

  getUserTimezones() {
    return [
      { id: 1, name: 'Europe/London GMT +0:00' },
      { id: 2, name: 'Europe/Paris GMT +1:00' },
      { id: 3, name: 'Europe/Kiev GMT +2:00' },
    ]
  }

  // getUserLanguages() {
  //   return [
  //     { id: 1, name: 'English' },
  //     { id: 2, name: 'French' },
  //     { id: 3, name: 'German' },
  //     { id: 4, name: 'Spanish' },
  //     { id: 5, name: 'Chinese' },
  //     { id: 6, name: 'Japanese' },
  //   ]
  // }
  getUserLanguages(): Observable<LanguagesAccountSettings[]>{
    return this.http.get<LanguagesAccountSettings[]>(`${baseURL}languages/all`)
  }

  getUserPhoneCodes() {
    return [
      { id: 1, phonePrefix: '+38', countryFlag: 'EN' },
      { id: 2, phonePrefix: '+26', countryFlag: 'FR' },
      { id: 3, phonePrefix: '+36', countryFlag: 'GR' },
      { id: 4, phonePrefix: '+46', countryFlag: 'SP' },
      { id: 5, phonePrefix: '+56', countryFlag: 'CH' },
      { id: 6, phonePrefix: '+66', countryFlag: 'JP' },
    ]
  }

  getUserTransactions() {
    return [
      { 
        transactionID: 'C1125643575474623',
        time: new Date("2023-04-07"),
        description: 'Paid for package',
        packageID: 123265142,
        teacherName: 'Angela Camindo',
        amount: 70,
        status: 'Completed'
      },
      { 
        transactionID: 'C1125643575474654',
        time: new Date("2023-04-07"),
        description: 'Paid for package',
        packageID: 123265143,
        teacherName: 'Cristina Novak',
        amount: 70,
        status: 'Completed'
      }
    ]
  }


  changePassword(pass: NewPassword): Observable<unknown>{
    return this.http.post(`${baseURL}user/change-password`, pass, {});
  }

}