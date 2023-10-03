import { Injectable } from '@angular/core';
import { IRegistration } from '../interfaces/auth.interfaces';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  registration: IRegistration | undefined = undefined;

  constructor() {}

  setRegistration(registration: IRegistration): void {
    this.registration = registration;
  }

  getRegistration(): IRegistration | undefined {
    return this.registration;
  }

  clearRegistration(): void {
    this.registration = undefined;
  }
}
