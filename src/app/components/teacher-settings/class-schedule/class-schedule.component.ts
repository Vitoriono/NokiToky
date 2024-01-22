import { Component, HostListener } from '@angular/core';
import { Store } from '@ngrx/store';
import { SELECTOR_TIME_TOP, DELETE_SIGN_TOP, DELETE_SIGN_LEFT } from 'src/app/constants/tutor-registration.constants';
import { ChangeState } from 'src/app/reducers/change-template/change.reducer';
import { CurrentTeacherService } from 'src/app/services/current-teacher.service';
import { TeacherRegistrationService } from 'src/app/services/teacher-registration.service';
import { TutorFormList } from 'src/app/shared/form-switch/form-list.enum';
import { FormSwichService } from 'src/app/shared/form-switch/form-swich.service';

@Component({
  selector: 'app-class-schedule',
  templateUrl: './class-schedule.component.html',
  styleUrls: ['./class-schedule.component.scss']
})
export class ClassScheduleComponent {
  constructor(
    private store$: Store<ChangeState>,
    private teacherRegistrationService: TeacherRegistrationService,
    private formSwichService: FormSwichService,
    private currentTeacherService: CurrentTeacherService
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
    time: Array<{id: number, start: string, finish: string}> 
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
  
  startTime: string = '';
  finishTime: string = '';

  indexStartTime!: number;
  indexScheduleItem!: number;
  indexDeleteTime!: number;

  selectorY?: number;
  deleteItemX?: number;
  deleteItemY?: number;

  disabled: boolean = true;

  addCount: number = 0;
  deleteCount: number = 0; 
  newSchedule!: any;

  @HostListener('window:resize', ['$event'])
  onResize(event: any){
   this.resizeWindow =  event.target.innerWidth;
  }

  formatTime(){
    this.newSchedule.map((elem: any) => {
      elem.time.finish = elem.time.finish.slice(0, 5);
      elem.time.start = elem.time.start.slice(0, 5);
    });
  }

  getSheduleList() {
    this.currentTeacherService.getCurrentTeacherSettings().subscribe(value => {
      this.newSchedule = value.schedule;
      this.formatTime();
      this.newSchedule.map((item: any) => {
          this.schedule.map((elem: any) => {
            if(item.dayOfWeek === elem.dayOfWeek) {
              elem.time.push({id: item.id, ...item.time})
            }
          })
      })
    })
  }

  ngOnInit(): void {
    this.getSheduleList();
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

    let dayOfWeek = this.schedule[this.indexScheduleItem].dayOfWeek;
    let time = {start: this.startTime, finish: this.finishTime};

    this.currentTeacherService.createScheduleItem({dayOfWeek, time})
      .subscribe(() => {
        this.currentTeacherService.getCurrentTeacherSettings().subscribe(value => {
            this.newSchedule = value.schedule;
            this.formatTime()
      
            let sortedSchedules = [...this.newSchedule].sort((a,b) => a.id - b.id);
            let lastAdded = sortedSchedules[sortedSchedules.length - 1];

            this.schedule.map((elem: any) => {
              if(elem.dayOfWeek === lastAdded.dayOfWeek) {
                elem.time.push({id: lastAdded.id, ...lastAdded.time})
              }
            })
          })
      })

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

    let itemSchedule =  this.schedule[this.indexScheduleItem].time;
    this.currentTeacherService.deleteScheduleItem(itemSchedule[this.indexDeleteTime].id) 
      .subscribe(() => {
        itemSchedule.splice(this.indexDeleteTime, 1);
      })
    this.showDeleteItem = false;  
  }
}
