import { Injectable } from '@angular/core';
import { IRegistration } from '../interfaces/auth.interfaces';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  registData: IRegistration | undefined = undefined;

  constructor() {}

  setRegistration(regist: IRegistration): void {
    this.registData = regist;
  }

  getRegistration(): IRegistration | undefined {
    return this.registData;
  }

  clearRegistration(): void {
    this.registData = undefined;
  }
}
