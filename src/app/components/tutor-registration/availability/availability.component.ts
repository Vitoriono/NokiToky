import { Component, EventEmitter, Output, Renderer2 } from '@angular/core';
import { Store } from '@ngrx/store';
import { LeadToInitialStep } from 'src/app/reducers/change-template/change.actions';
import { ChangeState } from 'src/app/reducers/change-template/change.reducer';
import { UploadFilesService } from 'src/app/services/upload-files.service';

@Component({
  selector: 'app-availability',
  templateUrl: './availability.component.html',
  styleUrls: ['./availability.component.scss'],
})
export class AvailabilityComponent {
  constructor(
    private store$: Store<ChangeState>,
    private renderer: Renderer2,
    private uploadFilesService: UploadFilesService
  ) {}

  @Output() newItemEvent = new EventEmitter();

  timeList: Array<string> = [
    '07:00',
    '08:00',
    '09:00',
    '10:00',
    '11:00',
    '12:00',
    '13:00',
    '14:00',
    '15:00',
    '16:00',
    '17:00',
    '18:00',
    '19:00',
    '20:00',
    '21:00',
    '22:00',
  ];

  meetingList: Array<{ appointDay: string; selectedTimeList: Array<string> }> =
    [
      { appointDay: 'Monday', selectedTimeList: [] },
      { appointDay: 'Tuesday', selectedTimeList: [] },
      { appointDay: 'Wednesday', selectedTimeList: [] },
      { appointDay: 'Thursday', selectedTimeList: [] },
      { appointDay: 'Friday', selectedTimeList: [] },
      { appointDay: 'Saturday', selectedTimeList: [] },
      { appointDay: 'Sunday', selectedTimeList: [] },
    ];

  dayOfWeek!: string;

  ngOnInit(): void {}

  filterList(filterItem: string) {
    return this.meetingList.filter((elem) => {
      return elem.appointDay == filterItem;
    })[0].selectedTimeList;
  }

  removeClassItem(id: string) {
    const element: HTMLElement | null = document.getElementById(id);
    this.renderer.removeClass(element, 'paint');
  }

  selectDay(dayOfWeek: string): void {
    this.dayOfWeek = dayOfWeek;
    let diff = this.timeList.filter((elem) => {
      return !~this.filterList(dayOfWeek).indexOf(elem);
    });

    diff.map((elem) => {
      this.removeClassItem(elem);
    });

    this.filterList(dayOfWeek).map((elem: string) => {
      const element: HTMLElement | null = document.getElementById(elem);
      this.renderer.addClass(element, 'paint');
    });
  }

  selectTime(selectedTime: string) {
    if (!this.filterList(this.dayOfWeek).includes(selectedTime)) {
      this.filterList(this.dayOfWeek).push(selectedTime);
    } else if (this.filterList(this.dayOfWeek).includes(selectedTime)) {
      this.removeClassItem(
        `${this.filterList(this.dayOfWeek).splice(
          this.filterList(this.dayOfWeek).indexOf(selectedTime), 1
        )}`
      );
    }
  }

  complete() {
    this.uploadFilesService.form.append('availability', JSON.stringify(this.meetingList));
    this.uploadFilesService.upload().subscribe(data => console.log(data));

    this.newItemEvent.emit();
    this.store$.dispatch(new LeadToInitialStep());
  }
}
