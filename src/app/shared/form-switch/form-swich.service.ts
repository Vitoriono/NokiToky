import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { FormList, TutorFormList } from './form-list.enum';

@Injectable({
  providedIn: 'root',
})
export class FormSwichService {
  constructor() {}

  private forms$ = new BehaviorSubject<FormList>(FormList.authentication);
  public value$ = this.forms$.asObservable();

  setForm(forms: FormList): void {
    this.forms$.next(forms);
  }

  private formsTutor$ = new BehaviorSubject<TutorFormList>(
    TutorFormList.beginningForm
  );
  public tutorValue$ = this.formsTutor$.asObservable();

  setFormTutor(forms: TutorFormList): void {
    this.formsTutor$.next(forms);
  }
}
