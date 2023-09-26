import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  registData: any;

  constructor() {}

  setRegistration(regist: any) {
    this.registData = regist;
  }

  getRegistration() {
    return this.registData;
  }
}
