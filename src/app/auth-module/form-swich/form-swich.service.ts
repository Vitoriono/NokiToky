import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { FormList } from './form-list.enum';

@Injectable({
  providedIn: 'root',
})
export class FormSwichService {
  constructor() {}

  forms$ = new BehaviorSubject<FormList>(FormList.authentication);

  setForm(forms: FormList): void {
    this.forms$.next(forms);
  }

  getForm(): Observable<FormList> {
    return this.forms$.asObservable();
  }
}
