import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { TeacherFormList, UserFormList } from './form-list.enum';

@Injectable({
  providedIn: 'root',
})
export class FormSwichService {
  [x: string]: any;
  constructor() {}

  private formsUser$ = new BehaviorSubject<UserFormList>( UserFormList.authentication );
  public userValue$ = this.formsUser$.asObservable();

  setFormUser(forms: UserFormList): void {
    this.formsUser$.next(forms);
  }

  private formsTeacher$ = new BehaviorSubject<TeacherFormList>( TeacherFormList.beginningForm );
  public teacherValue$ = this.formsTeacher$.asObservable();

  setFormTeacher(forms: TeacherFormList): void {
    this.formsTeacher$.next(forms);
  }
}
