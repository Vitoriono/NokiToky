import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { BookingList, TutorFormList, UserFormList } from './form-list.enum';

@Injectable({
  providedIn: 'root',
})
export class FormSwichService {
  [x: string]: any;
  constructor() {}

  // Switch user registration
  private formsUser$ = new BehaviorSubject<UserFormList>( UserFormList.authentication );
  public userValue$ = this.formsUser$.asObservable();

  setFormUser(forms: UserFormList): void {
    this.formsUser$.next(forms);
  }

  // Switch teacher registration
  private formsTutor$ = new BehaviorSubject<TutorFormList>( TutorFormList.beginningForm );
  public tutorValue$ = this.formsTutor$.asObservable();

  setFormTutor(forms: TutorFormList): void {
    this.formsTutor$.next(forms);
  }

  // Switch booking modals
  private bookingModal$ = new BehaviorSubject<BookingList>( BookingList.bookingBegin );
  public bookingValue$ = this.bookingModal$.asObservable();

  setBookingModal(booking: BookingList): void {
    this.bookingModal$.next(booking);
  }
}
