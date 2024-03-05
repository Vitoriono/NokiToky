import { Component, ElementRef, Renderer2, OnInit, EventEmitter, Output, Input} from '@angular/core';
import { CurrentUserService } from 'src/app/services/current-user.service';
import { TeachersService } from 'src/app/services/teachers.service';
import { LessonDetails, ScheduleItem, TimeSlot} from '../../interfaces/teacher.interfaces';
import { Teacher } from '../../interfaces/teacher.interfaces';
import { ActivatedRoute } from '@angular/router';
import { UserSettingsService } from 'src/app/services/user-settings.service';
import { TimezoneData } from 'src/app/interfaces/user-settings.interfaces';


@Component({
  selector: 'app-teacher-schedule',
  templateUrl: './teacher-schedule.component.html',
  styleUrls: ['./teacher-schedule.component.scss'],
})
export class TeacherScheduleComponent implements OnInit {

  constructor(
    private route: ActivatedRoute,
    private elRef: ElementRef,
    private renderer: Renderer2,
    private teachersService: TeachersService,
    private currentUserService: CurrentUserService,
    private userSettingsService: UserSettingsService,
  ) {}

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

  
  
  daysOfWeek: Array<string> = [
    'TEACH_SETTINGS.SCHEDULE_BLOCK.DAYS.MON',
    'TEACH_SETTINGS.SCHEDULE_BLOCK.DAYS.TUE',
    'TEACH_SETTINGS.SCHEDULE_BLOCK.DAYS.WED',
    'TEACH_SETTINGS.SCHEDULE_BLOCK.DAYS.THU',
    'TEACH_SETTINGS.SCHEDULE_BLOCK.DAYS.FRI',
    'TEACH_SETTINGS.SCHEDULE_BLOCK.DAYS.SAT',
    'TEACH_SETTINGS.SCHEDULE_BLOCK.DAYS.SUN'
  ];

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
    this.endWeekUTC = new Date((this.endWeekUTC as any) - (8.64 * Math.pow(10, 7) * -(backDays)));
    this.teachersService.scheduleList(daysWeek, this.currentScheduleArray, this.endWeekUTC);
    this.getCurrentSchedule( this.currentScheduleArray);
  }

  getPreviousWeek() {
    this.weekCounter--
    let backDays = 7;

    this.endWeekUTC = new Date((this.endWeekUTC as any) - (8.64 * Math.pow(10, 7) * backDays));
    this.currentScheduleArray = [];

    if(this.weekCounter == 0){
      this.currentScheduleArray = this.concatSheduleArray;
      this.getCurrentSchedule( this.currentScheduleArray);
    } else {
      this.teachersService.scheduleList(backDays, this.currentScheduleArray, this.endWeekUTC);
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

  getCurrentWeek() {
    let today = new Date().getDay();
    if(today == 0)
      today = 7;

    let backDays = today - 1,
      forwardDays = 7 - today, 
      backDaysList: Array<{date: string, timeSlots: Array<any>}> = [],
      forwardDaysList: Array<{date: string, timeSlots: Array<any>}> = []

    this.endWeekUTC = new Date((new Date() as any) - (8.64 * Math.pow(10, 7) * -(forwardDays)));

    // Get the days before
    this.teachersService.scheduleList( backDays, backDaysList);  
      
    // Get the days after
    for(let i=0; i<= forwardDays && forwardDays !== 0; forwardDays--){
      let forward = new Date((new Date() as any) - (8.64 * Math.pow(10, 7) * -(forwardDays)))
        .toJSON().slice(0, 10);
      forwardDaysList.push({date: forward, timeSlots: []});
    }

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
  

  bookLesson(event: Event, timeSlot: TimeSlot, selectedDate: Date) {
    const lessonStart = timeSlot.start.slice(0,11);
    const date = new Date(selectedDate).toISOString().slice(0, 10);
    const lessonDetails: LessonDetails = {
      teacherId: this.currentTeacher.id,
      languageId: this.languageId,
      scheduled: `${date}T${lessonStart}Z`,
      duration: 'Hour',
    };
    this.reservedLessons = this.reservedLessons || [];
    this.reservedLessons.push(lessonDetails)
    if (this.currentUserId) {
      const clickedElement = event.target as HTMLElement;
      if (clickedElement.textContent === '  -  ') {
        return;
      } else {
        clickedElement.classList.toggle('select-by-current-user');
      }
      this.reservedLessonsChanged.emit([...this.reservedLessons]);
    }
  }

  prepareData(currentScheduleArray: any[]) {
    
    while (currentScheduleArray.length > 7){
      currentScheduleArray.pop()
    }
    const minLength = 5;
    const maxLength = Math.max(
      ...currentScheduleArray.map((item) => item.timeSlots.length)
    );

    const formattedData = [];
    for (let i = 0; i < maxLength - 1; i++) {
      const row = currentScheduleArray.map((schedule) => {
        return schedule.timeSlots[i] || { start: '', finish: '' };
      });

      while (row.length < 7) {
        row.push({ start: '', finish: '' });
      }
      formattedData.push(row);
    }

    while (formattedData.length < minLength) {
      const emptyRow = Array.from({ length: 7 }, () => ({
        start: '',
        finish: '',
      }));
      formattedData.push(emptyRow);
    }
    this.formattedData = formattedData;
  }

  selectLanguage(teach: any) {
    this.languageId = teach.id;
    this.selectedLanguage = teach.name;
  }
}