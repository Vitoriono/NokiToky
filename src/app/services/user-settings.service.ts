import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class UserSettingsService {

  getUserTimezones() {
    return [
      { id: 1, name: 'Europe/London GMT +0:00' },
      { id: 2, name: 'Europe/Paris GMT +1:00' },
      { id: 3, name: 'Europe/Kiev GMT +2:00' },
    ]
  }

  getUserLanguages() {
    return [
      { id: 1, name: 'English' },
      { id: 2, name: 'French' },
      { id: 3, name: 'German' },
      { id: 4, name: 'Spanish' },
      { id: 5, name: 'Chinese' },
      { id: 6, name: 'Japanese' },
    ]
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
}