import { Component, HostListener } from '@angular/core';
import { AuthService } from 'src/app/auth-module/auth.service';
import { ModalsPosition } from 'src/app/constants/modals-position';
import { TeachersService } from 'src/app/services/teachers.service';

@Component({
  selector: 'app-class-schedule',
  templateUrl: './class-schedule.component.html',
  styleUrls: ['./class-schedule.component.scss']
})
export class ClassScheduleComponent {
  constructor(
    private teachersService: TeachersService,
    private authService: AuthService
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
    this.teachersService.getCurrentTeacherSettings().subscribe(value => {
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
    this.authService.showOrHideList();
    this.getSheduleList();
    this.resizeWindow = window.screen.width;
  }

  getStartTime(time: string, index: number){
    this.startTime = time;
    this.indexStartTime = ++index;
  }

  getFinishTime(time: string){
    this.finishTime = time;
  }

  invokeSelector(index: number){
    const element: HTMLElement | null = document.getElementById(
      index.toString()
    );

    this.selectorY = element?.offsetTop! + ModalsPosition.selectorTimeTop;
    this.showSelector = true;
    this.indexScheduleItem = index;
  }

  addTime(){
    ++this.addCount;
    this.disabled = this.authService
              .validExistItem(this.addCount, this.deleteCount);

    let dayOfWeek = this.schedule[this.indexScheduleItem].dayOfWeek;
    let time = {start: this.startTime, finish: this.finishTime};

    this.teachersService.createScheduleItem({dayOfWeek, time})
      .subscribe(() => {
        this.teachersService.getCurrentTeacherSettings().subscribe(value => {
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

    this.deleteItemY = elementSchedule?.offsetTop! + ModalsPosition.deleteSignTop;
    this.deleteItemX = elementTime?.offsetLeft! - ModalsPosition.deleteSignLeft;
    this.indexDeleteTime = indexTimeItem;
    this.indexScheduleItem = indexScheduleItem;
    this.showDeleteItem = true;
  }

  deleteTime(){
    ++this.deleteCount;
    this.disabled = this.authService
              .validExistItem(this.addCount, this.deleteCount);

    let itemSchedule =  this.schedule[this.indexScheduleItem].time;
    this.teachersService.deleteScheduleItem(itemSchedule[this.indexDeleteTime].id) 
      .subscribe(() => {
        itemSchedule.splice(this.indexDeleteTime, 1);
      })
    this.showDeleteItem = false;  
  }
}
