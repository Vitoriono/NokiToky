import { Component, ElementRef, EventEmitter, Input, OnInit, Output, Renderer2 } from '@angular/core';
import { FormSwichService } from 'src/app/shared/form-switch/form-swich.service';
import { BookingList } from 'src/app/shared/form-switch/form-list.enum';
import { Store } from '@ngrx/store';
import { ChangeState } from 'src/app/reducers/change-template/change.reducer';
import { LeadToThirdStep } from 'src/app/reducers/change-template/change.actions';
import { ActivatedRoute  } from '@angular/router';
import { LessonDetails, ScheduleItem, Teacher, WhenDay } from 'src/app/interfaces/teacher.interfaces';
import { TimezoneData } from 'src/app/interfaces/user-settings.interfaces';
import { DateService } from 'src/app/services/date-service.service';
import { TeachersService } from 'src/app/services/teachers.service';
import { UserSettingsService } from 'src/app/services/user-settings.service';

@Component({
  selector: 'app-booking-calendar',
  templateUrl: './booking-calendar.component.html',
  styleUrls: ['./booking-calendar.component.scss']
})
export class BookingCalendarComponent {
  constructor(
    private formSwichService: FormSwichService,
    private store$: Store<ChangeState>,
    private route: ActivatedRoute,
    private elRef: ElementRef,
    private renderer: Renderer2,
    private teachersService: TeachersService,
    private dateService: DateService,
    private userSettingsService: UserSettingsService,
  ) {}

  ngOnInit(): void {
    this.loadUserTimezones();
    this.teacherId = +this.route.snapshot.queryParamMap.get('teacher')!;

    this.getCurrentSchedule(this.getCurrentWeek());

    let currentUser = JSON.parse(sessionStorage.getItem('auth-user') || 'null' );
    if(currentUser !== null){
      this.currentUserId = currentUser.id;
    }

    const languagesTaught = this.currentTeacher.languages.filter(lang =>lang.usage == 'Teaches' ); 
    if (languagesTaught.length !== 0){
      this.languageId = languagesTaught[0].id;
      this.selectedLanguage = languagesTaught[0].name;
    }
   }

  previewModal() {
    this.formSwichService.setBookingModal(BookingList.bookingBegin);
  }

  nextModal() {
    this.formSwichService.setBookingModal(BookingList.bookingCompleted);
    this.store$.dispatch(new LeadToThirdStep());
  }

  @Output() reservedLessonsChanged = new EventEmitter<any[]>();
  @Input() reservedLessons: LessonDetails [] = [];
  currentTeacherID: number | undefined;
  selectedLanguage: string = '';
  currentScheduleArray: ScheduleItem [] = [];
  schedule: Date [] = [];
  userTimezones: TimezoneData[] = [];
  languageId: number = 0;
  formattedData: any;
  currentUserId: number | undefined;
  currentTeacher: Teacher = {
    id: 0,
    slug: '',
    photo: '',
    video: '',
    fullName: '',
    completedLessons: '',
    description: '',
    minPrice: 0,
    teacherRait: '',
    lessonsPrices: [],
    languages: [],
  };

  currentMonth!: string;
  rangeWeek!: string;
  endWeekUTC!: Date;
  teacherId!: number;
  weekCounter: number = 0;
  nextInvoke: boolean = true;
  concatSheduleArray: ScheduleItem [] = []; 
  timeList = this.teachersService.timeList;
  resultDayList: Array<{dayName: string, dayNumber: string}> = []

  daysOfWeek: Array<string>  = 
    [
      'TEACH_SETTINGS.SCHEDULE_BLOCK.DAYS.MON',
      'TEACH_SETTINGS.SCHEDULE_BLOCK.DAYS.TUE',
      'TEACH_SETTINGS.SCHEDULE_BLOCK.DAYS.WED',
      'TEACH_SETTINGS.SCHEDULE_BLOCK.DAYS.THU',
      'TEACH_SETTINGS.SCHEDULE_BLOCK.DAYS.FRI',
      'TEACH_SETTINGS.SCHEDULE_BLOCK.DAYS.SAT',
      'TEACH_SETTINGS.SCHEDULE_BLOCK.DAYS.SUN'   
    ]
  
  monthNames = [
    'MONTH_NAMES.JAN',
    'MONTH_NAMES.FEB',
    'MONTH_NAMES.MAR',
    'MONTH_NAMES.APR',
    'MONTH_NAMES.MAY',
    'MONTH_NAMES.JUN',
    'MONTH_NAMES.JUL',
    'MONTH_NAMES.AUG',
    'MONTH_NAMES.SEP',
    'MONTH_NAMES.OCT',
    'MONTH_NAMES.NOV',
    'MONTH_NAMES.DEC',
  ]

  namingDaysOfWeek() {
    let daysList: Array<{dayName: string, dayNumber: string}> = []

    for(let i=0; i < this.currentScheduleArray.length; i++) {
      for(let j=0; j < this.daysOfWeek.length; j++) {
        i == j
          ? daysList.push({dayName: this.daysOfWeek[i], dayNumber: this.currentScheduleArray[i].date.slice(-2)})
          : ''
        }
    }
    this.resultDayList = daysList;
  }

  getMonthAndWeek(beginDate: Date, weekList: Array<ScheduleItem>) {
    this.currentMonth = this.monthNames[beginDate.getMonth()];
    this.rangeWeek = `${weekList[0].date.slice(-2)}-${weekList[6].date.slice(-2)}, 
                      ${weekList[0].date.slice(0, 4)}
                      `
  }

  getCurrentSchedule(currentRange: ScheduleItem []) {
    this.teachersService.getSchedule(this.teacherId, currentRange).subscribe((schedule: any) => {
      this.currentScheduleArray.map(elem => {
          schedule.map((x: any) => {
            if(elem.date == x.date && !elem.pastDay){
              elem.timeSlots = x.timeSlots

              
            }
          })
        })
      this.namingDaysOfWeek();
      this.prepareData(this.currentScheduleArray);
      });
      this.getMonthAndWeek(this.endWeekUTC, this.currentScheduleArray);

  }

  getNextWeek() {
    this.weekCounter++
    
    let backDays,
        daysWeek = 7;

    if(this.nextInvoke == true){
      backDays = 8
      this.nextInvoke = false;
    } else {
      backDays = 7
    }

    this.currentScheduleArray = [];
    this.endWeekUTC = this.dateService.getAftreOrBeforeUTC(backDays, WhenDay.After, this.endWeekUTC);

    this.dateService.scheduleList(daysWeek, WhenDay.Before, this.currentScheduleArray, this.endWeekUTC);
    this.getCurrentSchedule( this.currentScheduleArray);
  }

  getPreviousWeek() {
    this.weekCounter--
    let backDays = 7;

    this.endWeekUTC = this.dateService.getAftreOrBeforeUTC(backDays, WhenDay.Before, this.endWeekUTC);
    this.currentScheduleArray = [];

    if(this.weekCounter == 0){
      this.currentScheduleArray = this.concatSheduleArray;
      this.getCurrentSchedule( this.currentScheduleArray);
    } else {
      this.dateService.scheduleList(backDays, WhenDay.Before, this.currentScheduleArray, this.endWeekUTC);
      this.getCurrentSchedule( this.currentScheduleArray);
    }
  }

  loadUserTimezones() {
    this.userSettingsService.getUserTimezones().subscribe(
      (timezonesData) => {
        this.userTimezones = timezonesData;
      },
      (error) => {
        console.error('Failed to load user languages:', error);
      }
    );
  }

  getCurrentWeek() {
    let today = new Date().getDay();
    if(today == 0)
      today = 7;

    let backDays = today - 1,
      forwardDays = 7 - today, 
      backDaysList: Array<{date: string, timeSlots: Array<any>}> = [],
      forwardDaysList: Array<{date: string, timeSlots: Array<any>}> = []

    this.endWeekUTC = this.dateService.getAftreOrBeforeUTC(forwardDays, WhenDay.After);

    // Get the days before
    this.dateService.scheduleList( backDays, WhenDay.Before, backDaysList);  
      
    // Get the days after
    this.dateService.scheduleList( forwardDays, WhenDay.After, forwardDaysList); 

    forwardDaysList.reverse();

    this.concatSheduleArray = [...backDaysList, ...forwardDaysList];

    this.currentScheduleArray = this.concatSheduleArray;
    return [...backDaysList, ...forwardDaysList];
  }


  getFormattedDateString(date: Date): string {
    const year = date.getFullYear();
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    const day = date.getDate().toString().padStart(2, '0');
    return `${year}-${day}-${month}`;
  }

  onScroll(event: Event) {
    let scrollContainer = event.target as HTMLElement;
    let scrollWidth = scrollContainer.scrollWidth;
    let clientWidth = scrollContainer.clientWidth;
    let scrollProgress =
      (scrollContainer.scrollLeft / (scrollWidth - clientWidth + 670)) * 100;

    let scrollIndicator = this.elRef.nativeElement.querySelector('.scroll');
    this.renderer.setStyle(scrollIndicator, 'left', `${scrollProgress}%`);
  }
  

  bookLesson( rowId: any, timeId: any) {
      const element: HTMLElement | null = document.getElementById(
        `item_${rowId}_${timeId}`
      );
      this.renderer.addClass(element, 'free-item');
    
  }

  prepareData(currentScheduleArray: any[]) {
    let maxLength = Math.max(
      ...currentScheduleArray.map((item) => item.timeSlots.length)
      );
    let restTimeList = this.timeList.length - (maxLength - 1);

    const formattedData = [];
    for (let i = 0; i < maxLength - 1; i++) {
      const row = currentScheduleArray.map((schedule) => {
        if(schedule.timeSlots.length !== 0) {
          return {...schedule.timeSlots[i], id: 'free-time'}
        } else {
          return { id: 'disable-time'}
        }
      });

      formattedData.push(row);
    }

    for (let i = 0; i < restTimeList; i++) {
      const row = currentScheduleArray.map((schedule) => {
        return { id: 'disable-time'}
      });

      formattedData.push(row);
    }

    this.formattedData = formattedData;
  }

  selectLanguage(teach: any) {
    this.languageId = teach.id;
    this.selectedLanguage = teach.name;
  }

}
