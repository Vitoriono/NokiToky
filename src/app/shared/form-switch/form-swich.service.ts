import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { TutorFormList, UserFormList } from './form-list.enum';

@Injectable({
  providedIn: 'root',
})
export class FormSwichService {
  [x: string]: any;
  constructor() {}

  private formsUser$ = new BehaviorSubject<UserFormList>( UserFormList.registration );
  public userValue$ = this.formsUser$.asObservable();

  setFormUser(forms: UserFormList): void {
    this.formsUser$.next(forms);
  }

  private formsTutor$ = new BehaviorSubject<TutorFormList>( TutorFormList.uploadCertificate );
  public tutorValue$ = this.formsTutor$.asObservable();

  setFormTutor(forms: TutorFormList): void {
    this.formsTutor$.next(forms);
  }
}
