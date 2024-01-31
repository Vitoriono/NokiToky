import { Component, HostListener } from '@angular/core';
import { Store } from '@ngrx/store';
import { SELECTOR_TIME_TOP, DELETE_SIGN_TOP, DELETE_SIGN_LEFT } from 'src/app/constants/tutor-registration.constants';
import { LeadToSeventhStep } from 'src/app/reducers/change-template/change.actions';
import { ChangeState } from 'src/app/reducers/change-template/change.reducer';
import { TeacherRegistrationService } from 'src/app/services/teacher-registration.service';
import { TutorFormList } from 'src/app/shared/form-switch/form-list.enum';
import { FormSwichService } from 'src/app/shared/form-switch/form-swich.service';

@Component({
  selector: 'app-availability',
  templateUrl: './availability.component.html',
  styleUrls: ['./availability.component.scss'],
})
export class AvailabilityComponent {
  constructor(
    private store$: Store<ChangeState>,
    private teacherRegistrationService: TeacherRegistrationService,
    private formSwichService: FormSwichService,
  ) {}

  resizeWindow!: number; 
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

  schedule: Array<{ 
    dayOfWeek: string; 
    time: Array<{start: string, finish: string}> 
  }> =
    [
      { dayOfWeek: 'Monday', time: [],    },
      { dayOfWeek: 'Tuesday', time: [],   },
      { dayOfWeek: 'Wednesday', time: [], },
      { dayOfWeek: 'Thursday', time: [],  },
      { dayOfWeek: 'Friday', time: [],    },
      { dayOfWeek: 'Saturday', time: [],  },
      { dayOfWeek: 'Sunday', time: [],    },
    ];
    
  showSelector!: boolean;
  showStartList!: boolean;
  showFinishList!: boolean; 
  showDeleteItem!: boolean; 
  
  startTime: string = '12:00';
  finishTime: string = '13:00';

  indexStartTime!: number;
  indexScheduleItem!: number;
  indexDeleteTime!: number;

  selectorY?: number;
  deleteItemX?: number;
  deleteItemY?: number;

  disabled: boolean = true;

  addCount: number = 0;
  deleteCount: number = 0; 

  @HostListener('window:resize', ['$event'])
  onResize(event: any){
   this.resizeWindow =  event.target.innerWidth;
  }

  setSheduleValue() {
    let scheduleInStorage = JSON.parse(localStorage.getItem('scheduleList') || 'null');
    let scheduleCounter = JSON.parse(localStorage.getItem('scheduleCounter') || 'null');
    
    if(scheduleInStorage !== null){
      this.schedule = scheduleInStorage.schedule;
      this.addCount = scheduleCounter.add;
      this.deleteCount = scheduleCounter.delete;
      this.disabled = false;
    } 
  }

  ngOnInit(): void {
    this.teacherRegistrationService.showOrHideList();
    this.setSheduleValue(); 
    this.resizeWindow = window.screen.width;
  }

  getStartTime(time: string, index: number){
    this.startTime = time;
    this.indexStartTime = ++index;
  }

  getFinishTime(time: string){
    this.finishTime = time
  }

  invokeSelector(index: number){
    const element: HTMLElement | null = document.getElementById(
      index.toString()
    );

    this.selectorY = element?.offsetTop! + SELECTOR_TIME_TOP;
    this.showSelector = true;
    this.indexScheduleItem = index;
  }

  addTime(){
    ++this.addCount;
    this.disabled = this.teacherRegistrationService
              .validExistItem(this.addCount, this.deleteCount);

    this.schedule[this.indexScheduleItem].time
      .push({start: this.startTime, finish: this.finishTime})
    this.showSelector = false;
    this.startTime = '';
    this.finishTime = '';
  }

  getDeleteSign(indexTimeItem: number, indexScheduleItem: number){
    const elementTime: HTMLElement | null = document.getElementById(
      `time_${indexTimeItem}`
    );

    const elementSchedule: HTMLElement | null = document.getElementById(
      indexScheduleItem.toString()
    );

    this.deleteItemY = elementSchedule?.offsetTop! + DELETE_SIGN_TOP;
    this.deleteItemX = elementTime?.offsetLeft! - DELETE_SIGN_LEFT;
    this.indexDeleteTime = indexTimeItem;
    this.indexScheduleItem = indexScheduleItem;
    this.showDeleteItem = true;
  }

  deleteTime(){
    ++this.deleteCount;
    this.disabled = this.teacherRegistrationService
              .validExistItem(this.addCount, this.deleteCount);

    this.schedule[this.indexScheduleItem].time
      .splice(this.indexDeleteTime, 1);
    this.showDeleteItem = false;  
  }

  backToPrevious() {
    this.formSwichService.setFormTutor(TutorFormList.uploadVideo);
  }

  complete() {
    let schedule: Array<{ 
      dayOfWeek: string; 
      time: Array<{start: string, finish: string}> 
    }>  = [];

    this.schedule.map((elem) => {
      schedule.push(elem)
    })

    localStorage.setItem('scheduleList', JSON.stringify({schedule}));
    localStorage.setItem('scheduleCounter', JSON.stringify({
      add: this.addCount, delete: this.deleteCount
    }));

    this.store$.dispatch(new LeadToSeventhStep());
    this.formSwichService.setFormTutor(TutorFormList.pricesForm);
  }
}

    
    
    