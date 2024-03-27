import { Component } from '@angular/core';
import { Store } from '@ngrx/store';
import { ChangeState } from 'src/app/reducers/change-template/change.reducer';
import { BookingList } from 'src/app/shared/form-switch/form-list.enum';
import { FormSwichService } from 'src/app/shared/form-switch/form-swich.service';

@Component({
  selector: 'app-booking-completed',
  templateUrl: './booking-completed.component.html',
  styleUrls: ['./booking-completed.component.scss']
})
export class BookingCompletedComponent {
  constructor(
    private formSwichService: FormSwichService,
    private store$: Store<ChangeState>,
   ) {}

  userImg: string = 'assets/images/account-lesson-item-teacher-photo.png';
  typeLesson: string = 'Індивідуальний урок';
  pricePerHour: string = '4$ per hour';
  messenger: string = 'Zoom';
  dateWhenLesson: string = '24 серпня, 2024';
  timeWhenLesson: string = '16:00-17:00';

  ngOnInit(): void { }

  previewModal() {
    this.formSwichService.setBookingModal(BookingList.bookingCalendar);
  }
}
